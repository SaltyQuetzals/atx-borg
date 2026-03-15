<script lang="ts">
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<div class="page">
	<h1>Add a Burger</h1>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{/if}

	<form method="POST" enctype="multipart/form-data" class="add-form">
		<label>
			Restaurant name *
			<input type="text" name="name" required value={form?.name ?? ''} />
		</label>

		<label>
			Address
			<input type="text" name="address" value={form?.address ?? ''} />
		</label>

		<label>
			Date visited
			<input type="date" name="visited_on" value={form?.visited_on ?? ''} />
		</label>

		<label>
			Total cost of meal ($)
			<input type="number" name="price" min="0" step="0.01" value={form?.price ?? ''} />
		</label>

		<label>
			Photo
			<input type="file" name="photo" accept="image/*" />
		</label>

		<label>
			Notes
			<textarea name="notes" rows="3">{form?.notes ?? ''}</textarea>
		</label>

		<button type="submit" class="btn">Add Burger</button>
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

	.add-form {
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
		align-self: flex-start;
	}

	.btn:hover {
		background: var(--accent-hover);
	}

	.error {
		color: #e85020;
		margin-bottom: 1rem;
	}
</style>
