import { redirect, fail, error } from '@sveltejs/kit';
import { getRestaurantById, updateRestaurant } from '$lib/server/queries';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const id = parseInt(params.id, 10);
	if (isNaN(id)) error(404, 'Not found');
	const restaurant = await getRestaurantById(id);
	if (!restaurant) error(404, 'Restaurant not found');
	return { restaurant };
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const id = parseInt(params.id, 10);
		if (isNaN(id)) error(404, 'Not found');

		const formData = await request.formData();
		const name = (formData.get('name') as string)?.trim();
		if (!name) return fail(400, { error: 'Name is required' });

		const address = (formData.get('address') as string)?.trim() || null;
		const visited_on = (formData.get('visited_on') as string) || null;
		const priceRaw = formData.get('price') as string;
		const price = priceRaw ? parseFloat(priceRaw) : null;
		const notes = (formData.get('notes') as string)?.trim() || null;

		await updateRestaurant(id, { name, address, visited_on, price, notes });
		redirect(303, '/');
	}
};
