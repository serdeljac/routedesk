import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../db/pool.js';
import { STATUSES } from '../domain/status.js'

//Express Router
export const ordersRouter = Router();

// The columns every route sends back, renamed to camelCase for the JSON.
const orderColumns = `
    id, customer_name AS "customerName", 
    phone, address, lat, lng,
    window_start AS "windowStart", 
    window_end AS "windowEnd",
    notes, status, 
    created_at AS "createdAt"`;

// The filters GET /api/orders accepts, for example ?status=pending&date=2026-12-03
const ListQuery = z.object({
    status: z.enum(STATUSES).optional(), //Optional because no STATUSES means select all
    date: z.iso.date().optional(),  //Same for date
});

// GET /api/orders
ordersRouter.get('/', async (req, res) => {
    const query = ListQuery.parse(req.query);
    const where: string[] = [];
    const params: unknown[] = [];

    if (query.status) {
        params.push(query.status);
        where.push(`status = $${params.length}`);
    }

    if (query.date) {
        params.push(query.date);
        where.push(`(window_start AT TIME ZONE 'America/Vancouver')::date = $${params.length}`);
    }

    const { rows } = await pool.query(
        `SELECT ${orderColumns} FROM orders
        ${where.length > 0 ? `WHERE ${where.join(' AND ')}` : ''}
        ORDER BY window_start`,
        params,
    );
    res.json(rows);
});