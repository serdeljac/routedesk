import pg from 'pg';
import { env } from '../config.js';

// Approximate centres of eight Metro Vancouver areas.
const areas = [
    { name: 'Burnaby', lat: 49.2276, lng: -123.0076 },
    { name: 'Vancouver', lat: 49.2684, lng: -123.1683 },
    { name: 'Richmond', lat: 49.1666, lng: -123.1336 },
    { name: 'Surrey', lat: 49.1913, lng: -122.849 },
    { name: 'Coquitlam', lat: 49.2838, lng: -122.7932 },
    { name: 'New Westminster', lat: 49.2057, lng: -122.911 },
    { name: 'North Vancouver', lat: 49.32, lng: -123.0724 },
    { name: 'Langley', lat: 49.1044, lng: -122.66 },
];

const firstNames = ['Ava', 'Liam', 'Mia', 'Noah', 'Zoe', 'Ethan', 'Priya', 'Arjun', 'Mei', 'Jun'];
const lastNames = ['Chen', 'Singh', 'Wong', 'Patel', 'Nguyen', 'Kim', 'Smith', 'Garcia'];
const streets = ['Example St', 'Sample Ave', 'Test Rd', 'Demo Dr'];
const startHours = [9, 12, 15]; // windows 9-12, 12-3 and 3-6

// Returns one random item from a list.
function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

// Moves a coordinate by up to 0.01 degrees (about 1 km) either way.
function jitter(value: number): number {
  return value + (Math.random() - 0.5) * 0.02;
}

// Today's date in Vancouver, for example "2026-12-03".
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Vancouver' }).format(new Date());

// Tomorrow's date: one day after today.
const day = new Date(`${today}T00:00:00Z`);
day.setUTCDate(day.getUTCDate() + 1);
const tomorrow = day.toISOString().slice(0, 10);

const client = new pg.Client({ connectionString: env.DATABASE_URL });
await client.connect();

try {
    await client.query('BEGIN');
    await client.query('TRUNCATE orders, status_events RESTART IDENTITY CASCADE');

    for (let i = 0; i < 30; i++) {
        const area = pick(areas);
        const name = `${pick(firstNames)} ${pick(lastNames)}`;
        const phone = `604-555-01${String(i).padStart(2, '0')}`;
        const address = `${1000 + Math.floor(Math.random() * 9000)} ${pick(streets)}, ${area.name}`;
        const date = i < 15 ? today : tomorrow;

        await client.query(
        `INSERT INTO orders (customer_name, phone, address, lat, lng, window_start, window_end)
        VALUES ($1, $2, $3, $4, $5,
            ($6::date + make_time($7, 0, 0)) AT TIME ZONE 'America/Vancouver',
            ($6::date + make_time($7 + 3, 0, 0)) AT TIME ZONE 'America/Vancouver')`,
        [name, phone, address, jitter(area.lat), jitter(area.lng), date, pick(startHours)],
        );
    }

    await client.query('COMMIT');
    console.log(`Seeded 30 orders for ${today} and ${tomorrow}.`);
    } catch (err) {
    await client.query('ROLLBACK');
    throw err;
    } finally {
    await client.end();
}