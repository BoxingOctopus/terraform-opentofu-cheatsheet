<script>
	// Picks whose command the whole site shows. The choice is remembered.
	import { onMount } from 'svelte';
	import { tool } from '#lib/tool.svelte.js';

	const options = /** @type {const} */ (['terraform', 'tofu']);
	onMount(() => tool.restore());
</script>

<fieldset class="switch">
	<legend class="sr-only">Show commands for</legend>
	{#each options as t (t)}
		<label class={t}>
			<input type="radio" name="tool" value={t} checked={tool.current === t} onchange={() => tool.pick(t)} />
			<span>{t}</span>
		</label>
	{/each}
</fieldset>

<style>
	.switch { flex: none; display: flex; margin: 0; padding: 3px; border: 1px solid color-mix(in srgb, var(--fg) 45%, transparent); border-radius: var(--radius); background: var(--surface); }
	label { position: relative; cursor: pointer; }
	input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
	span { display: block; padding: 0 11px; font: 500 13px/36px var(--font-mono); font-stretch: 75%; color: var(--muted); border-radius: 2px; }
	label:hover span { color: var(--fg); }
	.terraform input:checked + span { background: var(--tf); color: #fff; }
	.tofu input:checked + span { background: var(--tofu); color: #1c1a05; }
	input:focus-visible + span { outline: 3px solid var(--focus); outline-offset: 2px; }
	@media (max-width: 480px) { span { padding-inline: 8px; font-size: 12px; } }
</style>
