import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'tokaido.proxy.rlwy.net',
  port: parseInt(process.env.DB_PORT || '28158'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'wRiZBRSnpyPkGAaEMFcKWEXBwUaMHrHv',
  database: process.env.DB_NAME || 'railway',
  waitForConnections: true,
  connectionLimit: 10,
  ssl: { rejectUnauthorized: false },
});

export default pool;
