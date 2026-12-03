//Start of the server code
import express from 'express';

//Simply, the function to be called in another file.
//This function creates an express app and returns it.
export function createApp() {

    const app = express();
    app.use(express.json());

    app.get('/api/health', (_req, res) => {
        res.json(
            {
                ok: true
            }
        )
    });

    return app;
}