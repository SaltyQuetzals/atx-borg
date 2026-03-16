<script lang="ts">
	import type { Restaurant } from '$lib/types';

	let { restaurant }: { restaurant: Restaurant } = $props();

	const badgeClass = $derived(
		restaurant.rank === 1
			? 'badge gold'
			: restaurant.rank === 2
				? 'badge silver'
				: restaurant.rank === 3
					? 'badge bronze'
					: 'badge default'
	);
</script>

<div class="rank-card">
	{#if restaurant.rank !== null}
		<div class={badgeClass}>#{restaurant.rank}</div>
	{/if}

	{#if restaurant.photo_url}
		<img src={restaurant.photo_url} alt={restaurant.name} class="photo" />
	{:else}
		<div class="photo-placeholder">🍔</div>
	{/if}

	<div class="info">
		<h2 class="name">{restaurant.name}</h2>
		{#if restaurant.address}
			<p class="address">{restaurant.address}</p>
		{/if}
		<div class="meta">
			{#if restaurant.visited_on}
				<span class="date">{restaurant.visited_on}</span>
			{/if}
			{#if restaurant.price}
				<span class="price">${Number(restaurant.price).toFixed(2)}</span>
			{/if}
		</div>
		{#if restaurant.notes}
			<p class="notes">{restaurant.notes}</p>
		{/if}
		<div class="card-actions">
			<a href="/{restaurant.id}/edit" class="action-link">Edit</a>
			<form method="POST" action="/{restaurant.id}/delete" onsubmit={(e) => { if (!confirm(`Delete ${restaurant.name}?`)) e.preventDefault(); }}>
				<button type="submit" class="action-delete">Delete</button>
			</form>
		</div>
	</div>
</div>

<style>
	.rank-card {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		background: var(--card-bg);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 1rem;
		position: relative;
	}

	.badge {
		font-weight: 800;
		font-size: 1.1rem;
		min-width: 2.5rem;
		text-align: center;
		padding: 0.25rem 0.5rem;
		border-radius: 8px;
		flex-shrink: 0;
	}

	.gold {
		background: #ffd700;
		color: #7a5a00;
	}
	.silver {
		background: #c0c0c0;
		color: #444;
	}
	.bronze {
		background: #cd7f32;
		color: #fff;
	}
	.default {
		background: var(--bg-muted);
		color: var(--text-muted);
	}

	.photo {
		width: 80px;
		height: 80px;
		object-fit: cover;
		border-radius: 8px;
		flex-shrink: 0;
	}

	.photo-placeholder {
		width: 80px;
		height: 80px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 2rem;
		background: var(--bg-muted);
		border-radius: 8px;
		flex-shrink: 0;
	}

	.info {
		flex: 1;
		min-width: 0;
	}

	.name {
		margin: 0 0 0.25rem;
		font-size: 1.1rem;
		font-weight: 700;
	}

	.address {
		margin: 0 0 0.25rem;
		font-size: 0.85rem;
		color: var(--text-muted);
	}

	.meta {
		display: flex;
		gap: 1rem;
		font-size: 0.85rem;
		color: var(--text-muted);
		margin-bottom: 0.25rem;
	}

	.notes {
		margin: 0 0 0.5rem;
		font-size: 0.9rem;
		color: var(--text);
		font-style: italic;
	}

	.card-actions {
		display: flex;
		gap: 0.75rem;
		align-items: center;
		margin-top: 0.25rem;
	}

	.action-link {
		font-size: 0.8rem;
		color: var(--text-muted);
		text-decoration: none;
	}

	.action-link:hover {
		color: var(--accent);
	}

	.action-delete {
		font-size: 0.8rem;
		color: var(--text-muted);
		background: none;
		border: none;
		cursor: pointer;
		padding: 0;
		font-family: inherit;
	}

	.action-delete:hover {
		color: #e85020;
	}
</style>
