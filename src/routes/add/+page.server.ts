import { redirect, fail } from '@sveltejs/kit';
import { put } from '@vercel/blob';
import { insertRestaurant, getRankedCount } from '$lib/server/queries';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const name = (formData.get('name') as string)?.trim();
		if (!name)
			return fail(400, {
				error: 'Name is required',
				name: '',
				address: '',
				visited_on: '',
				price: '',
				notes: ''
			});

		const address = (formData.get('address') as string)?.trim() || null;
		const visited_on = (formData.get('visited_on') as string) || null;
		const priceRaw = formData.get('price') as string;
		const price = priceRaw ? parseFloat(priceRaw) : null;
		const notes = (formData.get('notes') as string)?.trim() || null;

		let photo_url: string | null = null;
		const file = formData.get('photo') as File | null;
		if (file && file.size > 0) {
			const { url } = await put(file.name, file, { access: 'public' });
			photo_url = url;
		}

		const id = await insertRestaurant({ name, address, visited_on, price, photo_url, notes });
		const count = await getRankedCount();

		if (count === 0) {
			// No ranked entries yet — skip comparison, assign rank 1
			const { assignRank } = await import('$lib/server/queries');
			await assignRank(id, 1);
			redirect(303, '/');
		}

		redirect(303, `/compare?mode=insert&newId=${id}&lo=1&hi=${count}`);
	}
};
