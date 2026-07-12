import express from 'express';
import pool from '../db.js';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'javacodingpractice-secret-key-change-in-prod';

function requireAdmin(req, res, next) {
  try {
    const token = req.headers.authorization?.slice(7);
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded.is_admin) return res.status(403).json({ error: 'Admin required' });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// GET /api/admin/users
router.get('/users', requireAdmin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const sortField = req.query.sortField;
    const sortDirection = req.query.sortDirection === 'asc' ? 'ASC' : 'DESC';
    const offset = (page - 1) * pageSize;

    const colMap = { name: 'first_name', email: 'email', joined: 'created_at', role: 'is_admin' };
    const orderCol = colMap[sortField] || 'created_at';

    const [[{ total }]] = await pool.query('SELECT COUNT(*) as total FROM user_profiles');
    const [rows] = await pool.query(
      `SELECT id, email, first_name, last_name, is_admin, is_blocked, created_at FROM user_profiles ORDER BY ${orderCol} ${sortDirection} LIMIT ? OFFSET ?`,
      [pageSize, offset]
    );
    const users = rows.map(u => ({ ...u, is_admin: !!u.is_admin, is_blocked: !!u.is_blocked }));
    res.json({ users, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/admin/users/:id/block
router.patch('/users/:id/block', requireAdmin, async (req, res) => {
  try {
    const { is_blocked } = req.body;
    await pool.query('UPDATE user_profiles SET is_blocked = ? WHERE id = ?', [is_blocked, req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/admin/users/:id/admin
router.patch('/users/:id/admin', requireAdmin, async (req, res) => {
  try {
    const { is_admin } = req.body;
    await pool.query('UPDATE user_profiles SET is_admin = ? WHERE id = ?', [is_admin, req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', requireAdmin, async (req, res) => {
  try {
    await pool.query('DELETE FROM user_profiles WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
