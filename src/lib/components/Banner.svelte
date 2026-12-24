<script>
	// Page title in front of Mars. The home page shows everything as a plan, in dashed outlines.
	// Every next page "applies" one more thing, and the rock and sky turn from red to green and blue.
	import Scene from './Scene.svelte';

	/** @type {{ eyebrow: string, title: string, stage: number, tall?: boolean, children: import('svelte').Snippet, actions?: import('svelte').Snippet }} */
	let { eyebrow, title, stage, tall = false, children, actions } = $props();
</script>

<header class={['hero', { tall }]} style="--p:{(stage / 8) * 100}%">
	{#key stage}<Scene {stage} />{/key}
	<div class="wrap">
		<div class="text">
			<div class="eyebrow">{eyebrow}</div>
			<h1>{title}</h1>
			<p class="lede">{@render children()}</p>
			{#if actions}<div class="actions mt-2 flex flex-wrap gap-2">{@render actions()}</div>{/if}
		</div>
	</div>
</header>

<style>
	.hero { position: relative; overflow: hidden; isolation: isolate; color: var(--hero-ink); background: linear-gradient(color-mix(in oklab, var(--sky-wet) var(--p), var(--sky-dry)), color-mix(in oklab, var(--low-wet) var(--p), var(--low-dry)) 85%); }
	.text { display: grid; align-content: start; gap: 14px; min-height: 330px; max-width: 620px; padding-block: 44px 72px; }
	.tall .text { min-height: 420px; padding-block: 52px 84px; }
	.eyebrow { font-weight: 500; font-size: 16px; }
	.lede { font-size: 19px; line-height: 1.5; max-width: 50ch; }
	@media (min-width: 1081px) { .actions { max-width: 500px; } }
	.lede :global(code) { background: var(--hero-code); }
	@media (max-width: 1080px) {
		.text, .tall .text { min-height: 0; max-width: none; padding-block: 28px 200px; }
	}
	@media (max-width: 480px) {
		h1 { font-size: 46px; }
		.lede { font-size: 18px; }
		.text, .tall .text { padding-bottom: 176px; }
	}
</style>
