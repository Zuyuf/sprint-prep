import pg from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env and try again.');
}

export const pool = new pg.Pool({
  connectionString,
  connectionTimeoutMillis: 2000,
  query_timeout: 2000,
});

// Without a listener, an error on an idle connection would crash the process.
pool.on('error', (error) => {
  console.error('Idle database connection failed:', error.message);
});

export async function checkDatabase(): Promise<void> {
  await pool.query('SELECT 1');
}
