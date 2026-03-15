import { redirect, error } from '@sveltejs/kit';
import {
	getRestaurantById,
	getRestaurantAtRank,
	assignRank,
	swapRanks,
	getRankedCount
} from '$lib/server/queries';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const mode = url.searchParams.get('mode');

	if (mode === 'insert') {
		const newId = parseInt(url.searchParams.get('newId') ?? '');
		const lo = parseInt(url.searchParams.get('lo') ?? '');
		const hi = parseInt(url.searchParams.get('hi') ?? '');

		if (isNaN(newId) || isNaN(lo) || isNaN(hi)) error(400, 'Invalid params');

		if (lo > hi) {
			// Insert at rank lo
			await assignRank(newId, lo);
			redirect(303, '/');
		}

		const mid = Math.floor((lo + hi) / 2);
		const [newRestaurant, midRestaurant] = await Promise.all([
			getRestaurantById(newId),
			getRestaurantAtRank(mid)
		]);

		if (!newRestaurant) error(404, 'New restaurant not found');
		if (!midRestaurant) error(404, `No restaurant at rank ${mid}`);

		return { mode, newRestaurant, midRestaurant, lo, hi, mid };
	}

	if (mode === 'rerank') {
		const aId = parseInt(url.searchParams.get('aId') ?? '');
		const bId = parseInt(url.searchParams.get('bId') ?? '');
		if (isNaN(aId) || isNaN(bId)) error(400, 'Invalid params');

		const [a, b] = await Promise.all([getRestaurantById(aId), getRestaurantById(bId)]);
		if (!a || !b) error(404, 'Restaurant not found');

		return { mode, a, b };
	}

	error(400, 'Unknown comparison mode');
};

export const actions: Actions = {
	default: async ({ request, url }) => {
		const mode = url.searchParams.get('mode');
		const formData = await request.formData();

		if (mode === 'insert') {
			const newId = parseInt(url.searchParams.get('newId') ?? '');
			const lo = parseInt(url.searchParams.get('lo') ?? '');
			const hi = parseInt(url.searchParams.get('hi') ?? '');
			const mid = Math.floor((lo + hi) / 2);
			const winner = formData.get('winner') as string;

			if (winner === String(newId)) {
				// New restaurant wins → it's better than mid, search upper half
				const newHi = mid - 1;
				if (lo > newHi) {
					await assignRank(newId, lo);
					redirect(303, '/');
				}
				redirect(303, `/compare?mode=insert&newId=${newId}&lo=${lo}&hi=${newHi}`);
			} else {
				// Existing wins → new restaurant is worse, search lower half
				const newLo = mid + 1;
				const count = await getRankedCount();
				if (newLo > hi) {
					await assignRank(newId, newLo > count ? count + 1 : newLo);
					redirect(303, '/');
				}
				redirect(303, `/compare?mode=insert&newId=${newId}&lo=${newLo}&hi=${hi}`);
			}
		}

		if (mode === 'rerank') {
			const winner = formData.get('winner') as string;
			const aId = parseInt(url.searchParams.get('aId') ?? '');
			const bId = parseInt(url.searchParams.get('bId') ?? '');
			const [a, b] = await Promise.all([getRestaurantById(aId), getRestaurantById(bId)]);

			// If winner is ranked lower (higher number) than loser, swap
			const loserId = winner === String(aId) ? bId : aId;
			const loser = winner === String(aId) ? b : a;
			const winnerRestaurant = winner === String(aId) ? a : b;

			if (
				winnerRestaurant.rank !== null &&
				loser.rank !== null &&
				winnerRestaurant.rank > loser.rank
			) {
				await swapRanks(aId, bId);
			}

			redirect(303, '/');
		}

		redirect(303, '/');
	}
};
