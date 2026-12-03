import pg from 'pg';
import { env } from '../config.js'

export const pool = new pg.Pool({
    connectionString: env.DATABASE_URL,
    connectionTimeoutMillis: 5000,
})

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err.message)
})