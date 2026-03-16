<script lang="ts">
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	const r = data.restaurant;
</script>

<div class="page">
	<h1>Edit Burger</h1>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	<form method="POST" class="edit-form">
		<label>
			Restaurant name *
			<input type="text" name="name" required value={form?.error ? '' : r.name} />
		</label>

		<label>
			Address
			<input type="text" name="address" value={r.address ?? ''} />
		</label>

		<label>
			Date visited
			<input type="date" name="visited_on" value={r.visited_on ?? ''} />
		</label>

		<label>
			Total cost of meal ($)
			<input type="number" name="price" min="0" step="0.01" value={r.price ?? ''} />
		</label>

		<label>
			Notes
			<textarea name="notes" rows="3">{r.notes ?? ''}</textarea>
		</label>

		<div class="actions">
			<button type="submit" class="btn">Save Changes</button>
			<a href="/" class="btn-cancel">Cancel</a>
		</div>
	</form>
</div>

<style>
	.page {
		max-width: 500px;
	}

	h1 {
		font-size: 2rem;
		font-weight: 900;
		margin-bottom: 1.5rem;
		color: var(--accent);
	}

	.edit-form {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}

	label {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--text-muted);
	}

	input,
	textarea {
		background: var(--card-bg);
		border: 1px solid var(--border);
		border-radius: 8px;
		padding: 0.6rem 0.75rem;
		color: var(--text);
		font-size: 1rem;
		width: 100%;
	}

	input:focus,
	textarea:focus {
		outline: 2px solid var(--accent);
		border-color: transparent;
	}

	textarea {
		resize: vertical;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.btn {
		background: var(--accent);
		color: #1a1209;
		font-weight: 700;
		padding: 0.7rem 1.5rem;
		border: none;
		border-radius: 8px;
		font-size: 1rem;
		cursor: pointer;
		transition: background 0.15s;
	}

	.btn:hover {
		background: var(--accent-hover);
	}

	.btn-cancel {
		color: var(--text-muted);
		font-size: 0.9rem;
		text-decoration: none;
	}

	.btn-cancel:hover {
		color: var(--text);
	}

	.error {
		color: #e85020;
		margin-bottom: 1rem;
	}
</style>
