<script lang="ts">
	import { asset } from '$app/paths';

	/** Image du set, ou logo de l'app si l'image est absente / logo par défaut / en erreur. */
	type Props = { imageUrl: string; alt?: string };
	let { imageUrl, alt = '' }: Props = $props();
	let failed = $state(false);
	const usable = $derived(!!imageUrl && !imageUrl.includes('/logos/') && !failed);
</script>

{#if usable}
	<img
		class="set-img"
		src={imageUrl}
		{alt}
		loading="lazy"
		decoding="async"
		onerror={() => (failed = true)}
	/>
{:else}
	<img class="set-img logo-fallback" src={asset('/icons/icon-192.png')} {alt} decoding="async" />
{/if}
