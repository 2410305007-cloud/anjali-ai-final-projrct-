const mysql2 = require('mysql2/promise');
require('dotenv').config();

const connectionUri = process.env.DATABASE_URL || process.env.MYSQL_URL;

function buildPoolConfig() {
  const sslEnabled = process.env.DB_SSL === 'true';

  if (connectionUri) {
    const parsed = new URL(connectionUri);
    return {
      host: parsed.hostname,
      port: parsed.port ? parseInt(parsed.port, 10) : 3306,
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ''),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      timezone: '+00:00',
      ...(sslEnabled || parsed.searchParams.get('ssl-mode') === 'REQUIRED'
        ? { ssl: { rejectUnauthorized: false } }
        : {}),
    };
  }

  const rawHost = (process.env.DB_HOST || 'localhost').trim();
  if (/^https?:\/\//i.test(rawHost)) {
    throw new Error(
      `Invalid DB_HOST "${rawHost}". DB_HOST must be a MySQL hostname (e.g. "localhost" or "mysql.example.com"), not an HTTP/HTTPS URL. Put your frontend URL in CLIENT_URL instead.`
    );
  }

  return {
    host: rawHost,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'ironforge_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    timezone: '+00:00',
    ...(sslEnabled ? { ssl: { rejectUnauthorized: false } } : {}),
  };
}

const pool = mysql2.createPool(buildPoolConfig());

pool.getConnection()
  .then(conn => {
    console.log('✅ MySQL Connected Successfully');
    conn.release();
  })
  .catch(err => {
    console.error('❌ MySQL Connection Failed:', err.message);
  });

module.exports = pool;
