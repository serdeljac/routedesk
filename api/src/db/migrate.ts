import { env } from '../config.js'
import { runMigrations } from './migrator.js'

await runMigrations(env.DATABASE_URL)
console.log('Migrations are up to date.')
