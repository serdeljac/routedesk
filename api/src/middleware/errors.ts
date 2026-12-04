import type { ErrorRequestHandler, RequestHandler } from 'express';
import pg from 'pg';
import { ZodError } from 'zod';
import { HttpError } from '../errors.js';

// PostgreSQL error codes we can explain to the caller.
const dbErrors: Record<string, { status: number; message: string }> = {
    '23505': { status: 409, message: 'That already exists' },
    '23503': { status: 409, message: 'It refers to a record that does not exist' },
    '23514': { status: 400, message: 'A value breaks a database rule' },
};

// Runs when no route matched the URL.
export const notFound: RequestHandler = (_req, _res, next) => {
    next(new HttpError(404, 'Not found'));
};

// Runs when any route throws. Express knows it's an error handler because it has 4 parameters.
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof ZodError) {
        res.status(400).json({
        error: 'Check the highlighted fields',
        issues: err.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
        });
        return;
    }

    if (err instanceof HttpError) {
        res.status(err.status).json({ error: err.message });
        return;
    }

    if (err instanceof pg.DatabaseError) {
        const known = dbErrors[err.code ?? ''];
        if (known) {
        res.status(known.status).json({ error: known.message });
        return;
        }
    }

    if (err.type === 'entity.parse.failed') {
        res.status(400).json({ error: 'The request body is not valid JSON' });
        return;
    }

    console.error(err);
    res.status(500).json({ error: 'Something went wrong on our side' });
};