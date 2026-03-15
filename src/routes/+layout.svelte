<script lang="ts">
	let { children } = $props();
</script>

<svelte:head>
	<title>ATX Borg 🍔</title>
</svelte:head>

<div class="app">
	<header>
		<a href="/" class="logo">🍔 ATX Borg</a>
		<nav>
			<a href="/">Rankings</a>
			<a href="/add">Add Burger</a>
			<a href="/rerank">Re-rank</a>
		</nav>
	</header>

	<main>
		{@render children()}
	</main>
</div>

<style>
	:global(*) {
		box-sizing: border-box;
		margin: 0;
		padding: 0;
	}

	:global(:root) {
		--bg: #1a1209;
		--bg-muted: #2a1e0e;
		--card-bg: #231808;
		--border: #3d2c14;
		--text: #f5e6c8;
		--text-muted: #9b8060;
		--accent: #e8a020;
		--accent-hover: #f5b535;
	}

	:global(body) {
		background: var(--bg);
		color: var(--text);
		font-family: 'Georgia', serif;
		min-height: 100vh;
	}

	:global(a) {
		color: var(--accent);
		text-decoration: none;
	}

	:global(a:hover) {
		color: var(--accent-hover);
		text-decoration: underline;
	}

	:global(button, input, select, textarea) {
		font-family: inherit;
	}

	.app {
		max-width: 800px;
		margin: 0 auto;
		padding: 0 1rem;
	}

	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.25rem 0;
		border-bottom: 2px solid var(--border);
		margin-bottom: 2rem;
	}

	.logo {
		font-size: 1.5rem;
		font-weight: 900;
		color: var(--accent);
		text-decoration: none;
	}

	nav {
		display: flex;
		gap: 1.5rem;
		font-size: 0.95rem;
	}
</style>
