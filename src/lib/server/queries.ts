import { sql } from './db';
import type { Restaurant, RankedRestaurant, NewRestaurant } from '../types';

export async function getRankedList(): Promise<RankedRestaurant[]> {
	const { rows } = await sql`
		SELECT * FROM restaurants
		WHERE rank IS NOT NULL
		ORDER BY rank ASC
	`;
	return rows as RankedRestaurant[];
}

export async function getPendingRestaurants(): Promise<Restaurant[]> {
	const { rows } = await sql`
		SELECT * FROM restaurants
		WHERE rank IS NULL
		ORDER BY created_at DESC
	`;
	return rows as Restaurant[];
}

export async function getRestaurantAtRank(rank: number): Promise<Restaurant> {
	const { rows } = await sql`
		SELECT * FROM restaurants WHERE rank = ${rank} LIMIT 1
	`;
	return rows[0] as Restaurant;
}

export async function getRestaurantById(id: number): Promise<Restaurant> {
	const { rows } = await sql`
		SELECT * FROM restaurants WHERE id = ${id} LIMIT 1
	`;
	return rows[0] as Restaurant;
}

export async function insertRestaurant(data: NewRestaurant): Promise<number> {
	const { rows } = await sql`
		INSERT INTO restaurants (name, address, visited_on, price, photo_url, notes)
		VALUES (${data.name}, ${data.address}, ${data.visited_on}, ${data.price}, ${data.photo_url}, ${data.notes})
		RETURNING id
	`;
	return rows[0].id as number;
}

export async function assignRank(id: number, rank: number): Promise<void> {
	await sql`
		UPDATE restaurants SET rank = rank + 1
		WHERE rank >= ${rank} AND id != ${id}
	`;
	await sql`
		UPDATE restaurants SET rank = ${rank} WHERE id = ${id}
	`;
}

export async function swapRanks(idA: number, idB: number): Promise<void> {
	const { rows } = await sql`
		SELECT id, rank FROM restaurants WHERE id IN (${idA}, ${idB})
	`;
	const a = rows.find((r) => r.id === idA);
	const b = rows.find((r) => r.id === idB);
	if (!a || !b) return;
	await sql`UPDATE restaurants SET rank = ${b.rank} WHERE id = ${idA}`;
	await sql`UPDATE restaurants SET rank = ${a.rank} WHERE id = ${idB}`;
}

export async function getRankedCount(): Promise<number> {
	const { rows } = await sql`
		SELECT COUNT(*) as count FROM restaurants WHERE rank IS NOT NULL
	`;
	return parseInt(rows[0].count, 10);
}

export async function updateRestaurant(
	id: number,
	data: Omit<NewRestaurant, 'photo_url'>
): Promise<void> {
	await sql`
		UPDATE restaurants
		SET name = ${data.name}, address = ${data.address}, visited_on = ${data.visited_on},
		    price = ${data.price}, notes = ${data.notes}
		WHERE id = ${id}
	`;
}

export async function deleteRestaurant(id: number): Promise<void> {
	const { rows } = await sql`SELECT rank FROM restaurants WHERE id = ${id}`;
	const rank = rows[0]?.rank as number | null;
	await sql`DELETE FROM restaurants WHERE id = ${id}`;
	if (rank !== null) {
		await sql`UPDATE restaurants SET rank = rank - 1 WHERE rank > ${rank}`;
	}
}
