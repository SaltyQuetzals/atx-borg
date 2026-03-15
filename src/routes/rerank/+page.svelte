<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<div class="page">
	<h1>Re-rank</h1>
	<p class="subtitle">Pick two restaurants and compare them head-to-head.</p>

	{#if data.ranked.length < 2}
		<p class="empty">You need at least 2 ranked restaurants to re-rank.</p>
		<a href="/" class="btn">Back to rankings</a>
	{:else}
		<form method="POST" class="rerank-form">
			<label>
				Restaurant A
				<select name="aId" required>
					{#each data.ranked as r}
						<option value={r.id}>#{r.rank} — {r.name}</option>
					{/each}
				</select>
			</label>

			<label>
				Restaurant B
				<select name="bId" required>
					{#each data.ranked as r}
						<option value={r.id} selected={r === data.ranked[1]}>#{r.rank} — {r.name}</option>
					{/each}
				</select>
			</label>

			<button type="submit" class="btn">Compare</button>
		</form>
	{/if}
</div>

<style>
	.page {
		max-width: 500px;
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

	.rerank-form {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	label {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--text-muted);
	}

	select {
		background: var(--card-bg);
		border: 1px solid var(--border);
		border-radius: 8px;
		padding: 0.6rem 0.75rem;
		color: var(--text);
		font-size: 1rem;
	}

	select:focus {
		outline: 2px solid var(--accent);
		border-color: transparent;
	}

	.btn {
		display: inline-block;
		background: var(--accent);
		color: #1a1209;
		font-weight: 700;
		padding: 0.7rem 1.5rem;
		border: none;
		border-radius: 8px;
		font-size: 1rem;
		cursor: pointer;
		transition: background 0.15s;
		align-self: flex-start;
		text-decoration: none;
	}

	.btn:hover {
		background: var(--accent-hover);
		color: #1a1209;
		text-decoration: none;
	}

	.empty {
		color: var(--text-muted);
		margin-bottom: 1rem;
	}
</style>
