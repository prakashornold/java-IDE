import express from 'express';
import pool from '../db.js';

const router = express.Router();

// GET /api/problems
router.get('/', async (req, res) => {
  try {
    const { difficulty, search } = req.query;
    let sql = 'SELECT * FROM java_problems';
    const params = [];
    const conditions = [];

    if (difficulty && difficulty !== 'all') {
      conditions.push('difficulty = ?');
      params.push(difficulty);
    }
    if (search) {
      conditions.push('title LIKE ?');
      params.push(`%${search}%`);
    }
    if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');
    sql += ' ORDER BY number ASC';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/problems/random
router.get('/random', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM java_problems ORDER BY RAND() LIMIT 1');
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/problems/by-number/:number
router.get('/by-number/:number', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM java_problems WHERE number = ?', [req.params.number]);
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/problems/:id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM java_problems WHERE id = ?', [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/problems (admin)
router.post('/', async (req, res) => {
  try {
    const [[lastRow]] = await pool.query('SELECT number FROM java_problems ORDER BY number DESC LIMIT 1');
    const nextNumber = (lastRow?.number || 0) + 1;
    const { title, category, difficulty, description, input, output, starter_code, solution_code, hints } = req.body;
    const id = crypto.randomUUID();
    await pool.query(
      `INSERT INTO java_problems (id, number, title, category, difficulty, description, \`input\`, \`output\`, starter_code, solution_code, hints, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [id, nextNumber, title, category, difficulty, description || '', input || '', output || '', starter_code, solution_code, hints || '']
    );
    res.json({ id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/problems/:id (admin)
router.put('/:id', async (req, res) => {
  try {
    const allowed = ['title', 'category', 'difficulty', 'description', 'input', 'output', 'starter_code', 'solution_code', 'hints'];
    const fields = Object.keys(req.body).filter(k => allowed.includes(k));
    if (!fields.length) return res.status(400).json({ error: 'No valid fields' });
    const sql = `UPDATE java_problems SET ${fields.map(f => `\`${f}\` = ?`).join(', ')}, updated_at = NOW() WHERE id = ?`;
    await pool.query(sql, [...fields.map(f => req.body[f]), req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/problems/:id (admin)
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM java_problems WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/problems/admin/list (paginated admin list)
router.get('/admin/list', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const sortField = req.query.sortField;
    const sortDirection = req.query.sortDirection === 'asc' ? 'ASC' : 'DESC';
    const offset = (page - 1) * pageSize;

    const colMap = { number: 'number', title: 'title', category: 'category', difficulty: 'difficulty', created: 'created_at' };
    const orderCol = colMap[sortField] || 'created_at';

    const [[{ total }]] = await pool.query('SELECT COUNT(*) as total FROM java_problems');
    const [rows] = await pool.query(`SELECT * FROM java_problems ORDER BY ${orderCol} ${sortDirection} LIMIT ? OFFSET ?`, [pageSize, offset]);
    res.json({ problems: rows, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
