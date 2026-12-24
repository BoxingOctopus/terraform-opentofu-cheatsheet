<script module>
	import { getSample } from '#lib/samples.js';

	/** @typedef {import('#lib/types.js').CardData} CardData */

	/** The code a card shows, with what it prints. @param {CardData} card @returns {import('#lib/parse-samples.js').Sample} */
	export function cardSource(card) {
		if (!card.sample) return { code: card.code ?? '', output: '', kind: '', only: card.only };
		const s = getSample(card.sample);
		return card.quiet ? { ...s, output: '', outputTofu: undefined } : s;
	}

	const LIMIT = 66;

	/** Cards with long lines take the full width. @param {CardData} card */
	export const isWide = (card) => card.wide ?? cardSource(card).code.split('\n').some((l) => l.length > LIMIT);
</script>

<script>
	import { Copy, Check } from '@lucide/svelte';
	import { copyText } from '#lib/copy.js';
	import { esc, highlight, highlightPlan } from '#lib/highlight.js';
	import { command, printed, tool } from '#lib/tool.svelte.js';

	/** @type {{ card: CardData, wide?: boolean }} */
	let { card, wide = false } = $props();
	let source = $derived(cardSource(card));
	// Code for one of the two keeps its own name, whichever is picked.
	let shows = $derived(source.only ?? tool.current);
	let code = $derived(card.lang === 'shell' && !source.only ? command(source.code, shows) : source.code);
	let output = $derived(printed((shows === 'tofu' && source.outputTofu) || source.output, shows));
	/** @type {HTMLElement | undefined} */
	let el = $state();
	let copied = $state(false);
	// Full-width cards have room for the output next to the code.
	let side = $derived(wide && !!output && source.kind !== 'error');

	const LABELS = { plan: 'Plan', output: 'Output', error: 'Error', test: 'Result', '': '' };
	const NAMES = { terraform: 'Terraform only', tofu: 'OpenTofu only' };

	async function copy() {
		if (await copyText(code, el)) {
			copied = true;
			setTimeout(() => (copied = false), 1200);
		}
	}
</script>

<article class={['card', { wide }]}>
	<div class="card-head">
		<div class="mr-auto grid min-w-0 pb-1">
			<h3 class="title text-fg">{card.title} {#if source.only}<span class="tag {source.only === 'tofu' ? 'tofu' : 'tf'}">{NAMES[source.only]}</span>{/if}</h3>
			{#if card.note}<p class="text-sm text-muted">{@html card.note}</p>{/if}
		</div>
		<button type="button" class="copy" onclick={copy} aria-label={copied ? 'Copied' : `Copy code: ${card.title}`}>
			{#if copied}<Check size={15} aria-hidden="true" /> Copied{:else}<Copy size={15} aria-hidden="true" /> Copy{/if}
		</button>
	</div>
	<div class={['body', { side }]}>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (scrolls sideways, so the keyboard needs to reach it) -->
		<pre class="code" tabindex="0"><code bind:this={el}>{@html highlight(code, card.lang)}</code></pre>
		{#if output}
			<div class={['panel', source.kind]}>
				<span>{LABELS[source.kind]}</span>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre tabindex="0">{@html source.kind === 'plan' ? highlightPlan(output) : esc(output)}</pre>
			</div>
		{/if}
	</div>
</article>

<style>
	.body { flex: 1; display: flex; flex-direction: column; }
	.panel { display: grid; gap: 4px; align-content: start; padding: 10px 16px 14px; background: var(--out-bg); border-top: 1px dashed var(--plan); min-width: 0; }
	.panel span { font-size: 13px; font-weight: 600; color: var(--muted); }
	.panel pre { min-width: 0; overflow-x: auto; font: 400 12px/1.6 var(--font-mono); font-stretch: 75%; }
	.panel pre:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.panel.error { background: var(--warn-bg); border-top: 2px solid var(--warn); }
	.panel.error span { color: var(--warn); }
	.panel.error pre { white-space: pre-wrap; }
	@media (min-width: 900px) {
		.side { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
		.side .panel { border-top: 1px solid var(--rule); border-left: 1px dashed var(--plan); }
	}
</style>
