# Log

I write RouteDesk's code. I use Claude to explain errors and concepts
and to review code I've written. In certain cases, it also gives me the code needed to complete
an objectives without needing to spend long periods of time.

Some Claude helper prompt include:
"Write me some SQL tests based on the tables in @/api/migrations/001_orders.sql"


| Date | What I asked | What I changed after |
|---|---|---|
| 2026-12-03 | Why does Node want .js in my TypeScript imports? | Nothing. I learned the NodeNext rule. |


Commands to note:
1) docker compose exec db psql -U routedesk -c "\dt"
2) docker compose exec db psql -U routedesk -c "\d status_events"
3) docker compose exec db psql -U routedesk -c "SELECT count(*) FROM orders;"
4) docker compose exec db psql -U routedesk -c "SELECT id, address, window_start AT TIME ZONE 'America/Vancouver' AS starts_at FROM orders ORDER BY id LIMIT 5;"
5) Get-Content api\sql\practice.sql -Raw | docker compose exec -T db psql -U routedesk


Order we build:

# Set-up and rules (Install tools, create repo)
0.1 - Install the basic tools (Node.JS, Docker, VSC Extentions)
0.2 - Create the Repo in Github

# Scaffolding (Two workspaces, connect together)
1.1 - Create the two workspaces: api and web
1.2 - Install in 'api' express and typescript, then start/check the server
1.3 - Install in 'web' vite w/ React.js, then run the page
1.4 - Connect the 'web' to the 'api' and test

# Database (Docker file, Migrate SQL, Seed, Practice)
2.1a - Create a docker file called 'compose.yaml', 
2.1b - Create a .sql file with a 'CREATE DATABASE' command, then run the server

2.2a - Add the .env, .env.example, and .env.test files
2.2b - Install/configure ZOD, then test the server

2.3a - Create two files 'migrate.ts' and 'migrator.ts', add migrate under scripts in package.json
2.3b - In migrate.ts, fetch the DATABASE_URL from config.ts, and the function from migratior.ts (not yet written)
2.3c - In migrator.ts, checks if the files has been run before; if it ran it before, then skip it
2.3d - Migration files must start with a number and sorted to be executed in order properly
2.3e - Run COMMAND #1

2.4a - Add two tables connected to eachother in a single .sql file, labeled "001_orders.sql"
2.4b - Run "npm run migrate -w api", then run COMMAND #2
2.4c - Remember to shut down docker, then start up, then migrate

2.5a - Create a seed script; this clears the table data, then adds data
2.5b - Add a script ""seed": "tsx --env-file=.env src/db/seed.ts","
2.5c - Run COMMAND #3 and #4

2.6 - Create practice.sql and getting data; use COMMAND #5

# REST API (Create pool connection, add router, mount the router file into app.ts)
3a - Create a pool (keeps a connection open for several requests and remains open)
3b - Create a request http file where you can test api requests in VSC instead of a browser

