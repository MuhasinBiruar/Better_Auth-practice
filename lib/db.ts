import {Pool} from 'pg';

const globalForPool = global as unknown as {pool: Pool};

export const pool = globalForPool.pool || new Pool({
    connectionString: process.env.DB_URL,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    max: 20, // Set the maximum number of connections in the pool
    idleTimeoutMillis: 30000, // Close idle connections after 30 seconds
    connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
});

if (process.env.NODE_ENV !== 'production') globalForPool.pool = pool;