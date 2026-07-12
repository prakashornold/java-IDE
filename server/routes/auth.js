import express from 'express';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import jwt from 'jsonwebtoken';
import pool from '../db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'javacodingpractice-secret-key-change-in-prod';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const SERVER_URL = process.env.SERVER_URL || 'http://localhost:3001';

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      callbackURL: `${SERVER_URL}/api/auth/google/callback`,
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        if (!email) return done(new Error('No email from Google'), null);

        const [[existing]] = await pool.query(
          'SELECT id, email, first_name, last_name, is_admin, is_blocked FROM user_profiles WHERE email = ?',
          [email]
        );

        if (existing) {
          if (existing.is_blocked) return done(new Error('Account is blocked'), null);
          return done(null, { ...existing, is_admin: !!existing.is_admin });
        }

        const id = crypto.randomUUID();
        const firstName = profile.name?.givenName || '';
        const lastName = profile.name?.familyName || '';
        const avatarUrl = profile.photos?.[0]?.value || '';

        await pool.query(
          'INSERT INTO user_profiles (id, email, first_name, last_name, avatar_url, is_admin, is_blocked, created_at) VALUES (?, ?, ?, ?, ?, false, false, NOW())',
          [id, email, firstName, lastName, avatarUrl]
        );

        return done(null, { id, email, first_name: firstName, last_name: lastName, is_admin: false });
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

// GET /api/auth/google — redirect to Google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));

// GET /api/auth/google/callback — Google redirects here
router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: `${FRONTEND_URL}?auth_error=1` }),
  (req, res) => {
    const user = req.user;
    const token = jwt.sign(
      { id: user.id, email: user.email, is_admin: !!user.is_admin },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.redirect(`${FRONTEND_URL}?token=${token}`);
  }
);

// GET /api/auth/me — validate token
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });

    const token = authHeader.slice(7);
    const decoded = jwt.verify(token, JWT_SECRET);

    const [[user]] = await pool.query(
      'SELECT id, email, first_name, last_name, avatar_url, is_admin, is_blocked, created_at FROM user_profiles WHERE id = ?',
      [decoded.id]
    );
    if (!user) return res.status(401).json({ error: 'User not found' });
    if (user.is_blocked) return res.status(403).json({ error: 'Account is blocked' });

    res.json({ ...user, is_admin: !!user.is_admin, is_blocked: !!user.is_blocked });
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
});

export default router;
