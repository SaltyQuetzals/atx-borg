import { sql } from '@vercel/postgres';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env' });

await sql`
  CREATE TABLE IF NOT EXISTS restaurants (
    id          SERIAL PRIMARY KEY,
    name        TEXT NOT NULL,
    address     TEXT,
    visited_on  TEXT,
    price       NUMERIC(6,2),
    photo_url   TEXT,
    notes       TEXT,
    rank        INTEGER,
    created_at  TIMESTAMPTZ DEFAULT NOW()
  )
`;

console.log('Migration complete.');
process.exit(0);
