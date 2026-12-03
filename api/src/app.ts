//Start of the server code
import express from 'express';
import { pool } from './db/pool.js'
import { ordersRouter } from './routes/orders.js'

//Simply, the function to be called in another file.
//This function creates an express app and returns it.
export function createApp() {

    const app = express();
    app.use(express.json());

    //REST API endpoint to check the health of the server and database connection
    //This is the default health check
    app.get('/api/health', async (_req, res) => {
        await pool.query('SELECT 1');
        res.json({ ok: true, db: true });
    });

    //Name of page, parameters
    app.use(`/api/orders`, ordersRouter)

    return app;
}