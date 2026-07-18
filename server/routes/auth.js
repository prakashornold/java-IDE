import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'javacodingpractice-secret-key-change-in-prod';

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password, first_name, last_name } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const [[existing]] = await pool.query('SELECT id FROM user_profiles WHERE email = ?', [email]);
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 10);
    const id = crypto.randomUUID();

    await pool.query(
      'INSERT INTO user_profiles (id, email, password_hash, first_name, last_name, is_admin, is_blocked, created_at) VALUES (?, ?, ?, ?, ?, false, false, NOW())',
      [id, email, passwordHash, first_name || '', last_name || '']
    );

    const profile = { id, email, first_name: first_name || '', last_name: last_name || '', is_admin: false, is_blocked: false };
    const token = jwt.sign({ id, email, is_admin: false }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const [[user]] = await pool.query('SELECT * FROM user_profiles WHERE email = ?', [email]);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    if (user.is_blocked) return res.status(403).json({ error: 'Account is blocked' });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const profile = { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name, is_admin: !!user.is_admin, is_blocked: !!user.is_blocked, created_at: user.created_at };
    const token = jwt.sign({ id: user.id, email: user.email, is_admin: !!user.is_admin }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/auth/me (validate token)
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });

    const token = authHeader.slice(7);
    const decoded = jwt.verify(token, JWT_SECRET);

    const [[user]] = await pool.query('SELECT id, email, first_name, last_name, is_admin, is_blocked, created_at FROM user_profiles WHERE id = ?', [decoded.id]);
    if (!user) return res.status(401).json({ error: 'User not found' });
    if (user.is_blocked) return res.status(403).json({ error: 'Account is blocked' });

    res.json({ ...user, is_admin: !!user.is_admin, is_blocked: !!user.is_blocked });
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
});

export default router;
