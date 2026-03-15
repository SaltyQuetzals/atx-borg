import { getRankedList, getPendingRestaurants } from '$lib/server/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [ranked, pending] = await Promise.all([getRankedList(), getPendingRestaurants()]);
	return { ranked, pending };
};
