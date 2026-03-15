import { redirect } from '@sveltejs/kit';
import { getRankedList } from '$lib/server/queries';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async () => {
	const ranked = await getRankedList();
	return { ranked };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const aId = formData.get('aId') as string;
		const bId = formData.get('bId') as string;
		redirect(303, `/compare?mode=rerank&aId=${aId}&bId=${bId}`);
	}
};
