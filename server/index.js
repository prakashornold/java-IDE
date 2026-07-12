import express from 'express';
import cors from 'cors';
import passport from 'passport';
import pool from './db.js';
import problemsRouter from './routes/problems.js';
import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
}));
app.use(express.json());
app.use(passport.initialize());

app.use('/api/auth', authRouter);
app.use('/api/problems', problemsRouter);
app.use('/api/admin', adminRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

async function start() {
  try {
    await pool.query('SELECT 1');
    console.log('MySQL connected successfully');
    await ensureTables();
    app.listen(PORT, () => console.log(`API server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to connect to MySQL:', err.message);
    process.exit(1);
  }
}

async function ensureTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS java_problems (
      id VARCHAR(36) PRIMARY KEY,
      number INT NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) DEFAULT '',
      difficulty ENUM('easy','medium','hard') DEFAULT 'easy',
      description TEXT,
      \`input\` TEXT,
      \`output\` TEXT,
      starter_code LONGTEXT,
      solution_code LONGTEXT,
      hints TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_profiles (
      id VARCHAR(36) PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      first_name VARCHAR(100) DEFAULT '',
      last_name VARCHAR(100) DEFAULT '',
      avatar_url VARCHAR(500),
      is_admin TINYINT(1) DEFAULT 0,
      is_blocked TINYINT(1) DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Ensure avatar_url column exists for existing deployments
  const [[avatarCol]] = await pool.query(
    `SELECT COUNT(*) AS cnt FROM information_schema.columns
     WHERE table_schema = DATABASE() AND table_name = 'user_profiles' AND column_name = 'avatar_url'`
  );
  if (avatarCol.cnt === 0) {
    await pool.query(`ALTER TABLE user_profiles ADD COLUMN avatar_url VARCHAR(500) AFTER last_name`);
  }

  console.log('Tables verified/created');
}

start();
