import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL || 'postgres://chunxuyang:insecurepassword@127.0.0.1:5432/augi_tutorial_todo';

const pool = new Pool({
  connectionString: connectionString,
});

export default pool;
