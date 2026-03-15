<script lang="ts">
	import RankCard from '$lib/components/RankCard.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<div class="page">
	{#if data.ranked.length === 0 && data.pending.length === 0}
		<div class="empty">
			<p class="empty-icon">🍔</p>
			<h1>No burgers yet!</h1>
			<p>Start building your ranked list.</p>
			<a href="/add" class="btn">Add your first burger</a>
		</div>
	{:else}
		<h1>Burger Rankings</h1>

		{#if data.ranked.length > 0}
			<ol class="ranked-list">
				{#each data.ranked as restaurant}
					<li>
						<RankCard {restaurant} />
					</li>
				{/each}
			</ol>
		{/if}

		{#if data.pending.length > 0}
			<section class="pending-section">
				<h2>Pending Ranking</h2>
				<p class="pending-note">These were added but not yet ranked. Finish ranking them below.</p>
				{#each data.pending as restaurant}
					<div class="pending-card">
						<RankCard {restaurant} />
						<a
							href={`/compare?mode=insert&newId=${restaurant.id}&lo=1&hi=${data.ranked.length}`}
							class="btn btn-sm"
						>
							Finish ranking
						</a>
					</div>
				{/each}
			</section>
		{/if}
	{/if}
</div>

<style>
	.page {
		padding-bottom: 3rem;
	}

	h1 {
		font-size: 2rem;
		font-weight: 900;
		margin-bottom: 1.5rem;
		color: var(--accent);
	}

	.ranked-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.empty {
		text-align: center;
		padding: 4rem 1rem;
	}

	.empty-icon {
		font-size: 4rem;
		margin-bottom: 1rem;
	}

	.empty h1 {
		margin-bottom: 0.5rem;
	}

	.empty p {
		color: var(--text-muted);
		margin-bottom: 1.5rem;
	}

	.btn {
		display: inline-block;
		background: var(--accent);
		color: #1a1209;
		font-weight: 700;
		padding: 0.6rem 1.25rem;
		border-radius: 8px;
		text-decoration: none;
		transition: background 0.15s;
	}

	.btn:hover {
		background: var(--accent-hover);
		text-decoration: none;
		color: #1a1209;
	}

	.btn-sm {
		padding: 0.4rem 0.9rem;
		font-size: 0.875rem;
	}

	.pending-section {
		margin-top: 2.5rem;
		border-top: 1px solid var(--border);
		padding-top: 1.5rem;
	}

	.pending-section h2 {
		font-size: 1.25rem;
		margin-bottom: 0.25rem;
		color: var(--text-muted);
	}

	.pending-note {
		font-size: 0.875rem;
		color: var(--text-muted);
		margin-bottom: 1rem;
	}

	.pending-card {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}
</style>
