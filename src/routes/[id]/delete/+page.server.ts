import { redirect, error } from '@sveltejs/kit';
import { deleteRestaurant } from '$lib/server/queries';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ params }) => {
		const id = parseInt(params.id, 10);
		if (isNaN(id)) error(404, 'Not found');
		await deleteRestaurant(id);
		redirect(303, '/');
	}
};
