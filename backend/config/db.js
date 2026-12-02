const mysql2 = require('mysql2/promise');
require('dotenv').config();

const connectionUri = process.env.DATABASE_URL || process.env.MYSQL_URL;

function formatDbError(err) {
  if (!err) return 'Unknown database error';
  const parts = [];
  if (err.code) parts.push(err.code);
  if (err.message) parts.push(err.message);
  if (Array.isArray(err.errors) && err.errors.length > 0) {
    const inner = err.errors
      .map(e => [e.code, e.address && e.port ? `${e.address}:${e.port}` : e.message].filter(Boolean).join(' '))
      .filter(Boolean);
    if (inner.length > 0) parts.push(`[${inner.join(', ')}]`);
  }
  return parts.join(': ') || err.name || String(err);
}

function resolvePoolConfig() {
  const sslEnabled = process.env.DB_SSL === 'true';

  if (connectionUri) {
    try {
      const parsed = new URL(connectionUri);
      const config = {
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
      return { config, configError: null };
    } catch (err) {
      return {
        config: { host: 'invalid-uri.invalid', port: 3306 },
        configError: new Error(`Invalid DATABASE_URL / MYSQL_URL: ${err.message}`),
      };
    }
  }

  const rawHost = (process.env.DB_HOST || 'localhost').trim();
  const port = process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306;
  const database = process.env.DB_NAME || 'ironforge_db';

  if (/^https?:\/\//i.test(rawHost)) {
    return {
      config: { host: 'invalid-host.invalid', port, database },
      configError: new Error(
        `Invalid DB_HOST "${rawHost}". DB_HOST must be a MySQL hostname (e.g. "mysql.example.com"), not an HTTP/HTTPS URL. Put your frontend URL in CLIENT_URL instead.`
      ),
    };
  }

  return {
    config: {
      host: rawHost,
      port,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      timezone: '+00:00',
      ...(sslEnabled ? { ssl: { rejectUnauthorized: false } } : {}),
    },
    configError: null,
  };
}

const { config, configError } = resolvePoolConfig();
const pool = mysql2.createPool(config);

if (configError) {
  const rejectWithConfigError = () => Promise.reject(configError);
  pool.getConnection = rejectWithConfigError;
  pool.query = rejectWithConfigError;
  pool.execute = rejectWithConfigError;
}

const dbTarget = `host=${config.host}, port=${config.port || 3306}, db=${config.database || ''}, ssl=${Boolean(config.ssl)}`;

pool.formatDbError = formatDbError;
pool.dbTarget = dbTarget;
pool.configError = configError;

module.exports = pool;
