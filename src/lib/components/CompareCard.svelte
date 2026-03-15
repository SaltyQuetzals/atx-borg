<script lang="ts">
	import type { Restaurant } from '$lib/types';

	let { restaurant, name }: { restaurant: Restaurant; name: string } = $props();
</script>

<button class="compare-card" type="submit" {name} value={restaurant.id}>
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
				<span>{restaurant.visited_on}</span>
			{/if}
			{#if restaurant.price}
				<span>${Number(restaurant.price).toFixed(2)}</span>
			{/if}
		</div>
		{#if restaurant.notes}
			<p class="notes">{restaurant.notes}</p>
		{/if}
		{#if restaurant.rank !== null}
			<p class="rank">Current rank: #{restaurant.rank}</p>
		{/if}
	</div>

	<div class="pick-label">Pick this one →</div>
</button>

<style>
	.compare-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		background: var(--card-bg);
		border: 2px solid var(--border);
		border-radius: 16px;
		padding: 1.5rem;
		cursor: pointer;
		text-align: left;
		width: 100%;
		transition:
			border-color 0.15s,
			transform 0.1s,
			box-shadow 0.15s;
		font-family: inherit;
		color: inherit;
	}

	.compare-card:hover {
		border-color: var(--accent);
		transform: translateY(-2px);
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
	}

	.compare-card:active {
		transform: translateY(0);
	}

	.photo {
		width: 100%;
		max-height: 200px;
		object-fit: cover;
		border-radius: 10px;
	}

	.photo-placeholder {
		width: 100%;
		height: 160px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 4rem;
		background: var(--bg-muted);
		border-radius: 10px;
	}

	.info {
		width: 100%;
	}

	.name {
		margin: 0 0 0.25rem;
		font-size: 1.3rem;
		font-weight: 800;
	}

	.address {
		margin: 0 0 0.25rem;
		font-size: 0.875rem;
		color: var(--text-muted);
	}

	.meta {
		display: flex;
		gap: 1rem;
		font-size: 0.875rem;
		color: var(--text-muted);
		margin-bottom: 0.5rem;
	}

	.notes {
		margin: 0.25rem 0;
		font-size: 0.9rem;
		font-style: italic;
	}

	.rank {
		margin: 0.25rem 0 0;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--accent);
	}

	.pick-label {
		font-weight: 700;
		font-size: 1rem;
		color: var(--accent);
		margin-top: auto;
	}
</style>
