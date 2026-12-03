import { readdir, readFile } from "node:fs/promises";
import pg from 'pg'

const dir = new URL('../../migrations/', import.meta.url)

export async function runMigrations(connectionString: string) {
    const client = new pg.Client({ connectionString });
    await client.connect();

    try {
        // PART 1 - Create a table to store a record of the ran migrations
        await client.query(`
            CREATE TABLE IF NOT EXISTS schema_migrations (
            name  text PRIMARY KEY,
            run_at timestamptz NOT NULL DEFAULT now()
            )`);

        // PART 2 - Get the names of the .sql files in the migrations directory, then sort them
        const names = await readdir(dir);
        const files = names.filter((name) => name.endsWith('.sql'));
        files.sort();

        // PART 3 - Get the names of the migrations that have already been run
        const result = await client.query('SELECT name FROM schema_migrations')
        const done = new Set(result.rows.map((row) => row.name))

        // PART 4 - Run the migrations that have not yet been run
        for (const file of files) {

            //Check if the files in the Part 2 array match with Part 3. If so, skip running the rest of the code, and check then next file in the array
            if (done.has(file)) continue;

            //Get the file location, if the file is not found, throw an error
            const sql = await readFile(new URL(file, dir), 'utf8');

            try {
                //Do not save anything until later
                await client.query('BEGIN');
                //Run the SQL file (not executed yet)
                await client.query(sql);
                //Add the file name to the schema_migrations table
                await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
                //Now you can save it to the database
                await client.query('COMMIT');
                console.log(`Ran ${file}`);
            } catch (err) {
                //Close the file and rollback the changes made to the database, then throw an error with the file name and the error message
                await client.query('ROLLBACK');
                throw new Error(`Migration ${file} failed`, { cause: err });
            }
        }
        
    } finally {
        await client.end();
    }
}