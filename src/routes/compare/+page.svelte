<script lang="ts">
	import CompareCard from '$lib/components/CompareCard.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<div class="page">
	{#if data.mode === 'insert' && data.newRestaurant && data.midRestaurant}
		<h1>Which is better?</h1>
		<p class="subtitle">
			Comparing <strong>{data.newRestaurant.name}</strong> (new) against rank #{data.mid}
		</p>

		<form method="POST" class="compare-grid">
			<CompareCard restaurant={data.newRestaurant} name="winner" />
			<div class="vs">VS</div>
			<CompareCard restaurant={data.midRestaurant} name="winner" />
		</form>
	{:else if data.mode === 'rerank' && data.a && data.b}
		<h1>Which is better?</h1>
		<p class="subtitle">Pick the one you prefer</p>

		<form method="POST" class="compare-grid">
			<CompareCard restaurant={data.a} name="winner" />
			<div class="vs">VS</div>
			<CompareCard restaurant={data.b} name="winner" />
		</form>
	{/if}
</div>

<style>
	.page {
		padding-bottom: 3rem;
	}

	h1 {
		font-size: 2rem;
		font-weight: 900;
		color: var(--accent);
		margin-bottom: 0.5rem;
	}

	.subtitle {
		color: var(--text-muted);
		margin-bottom: 2rem;
	}

	.compare-grid {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 1.5rem;
		align-items: center;
	}

	.vs {
		font-size: 1.5rem;
		font-weight: 900;
		color: var(--text-muted);
		text-align: center;
	}

	@media (max-width: 600px) {
		.compare-grid {
			grid-template-columns: 1fr;
		}
		.vs {
			text-align: center;
		}
	}
</style>
