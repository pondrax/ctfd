<script lang="ts">
	import "../app.css";
	import "iconify-icon";
	import favicon from "$lib/assets/favicon.svg";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>CTF</title>
</svelte:head>

{@render children?.()}
