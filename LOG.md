# Log

I write RouteDesk's code. I use Claude to explain errors and concepts
and to review code I've written. It doesn't write features.

| Date | What I asked | What I changed after |
|---|---|---|
| 2026-12-03 | Why does Node want .js in my TypeScript imports? | Nothing. I learned the NodeNext rule. |


Order we build:


Set-up and rules
0.1 - Install the basic tools (Node.JS, Docker, VSC Extentions)
0.2 - Create the Repo in Github

Scaffolding
1.1 - Create the two workspaces: api and web
1.2 - Install in 'api' express and typescript, then start/check the server
1.3 - Install in 'web' vite w/ React.js, then run the page
1.4 - Connect the 'web' to the 'api' and test

Database
2.1 - Create a docker file called 'compose.yaml', create a .sql file with a 'CREATE DATABASE' command, then run the server
2.2a - Add the .env, .env.example, and .env.test files
2.2b - Install/configure ZOD, then test the server
2.3a - Create a migrator 