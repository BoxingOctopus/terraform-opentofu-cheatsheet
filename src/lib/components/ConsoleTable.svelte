<script>
	// Expressions next to the values both consoles gave. The expression copies on click.
	import CmdTable from './CmdTable.svelte';
	import { esc, highlightHcl } from '#lib/highlight.js';

	/** @type {{ rows: string[][], title?: string }} */
	let { rows, title = 'Expression' } = $props();
	let cells = $derived(rows.map(([e, value]) => [e, `<code class="value">${highlightHcl(value) || esc(value)}</code>`]));
</script>

<CmdTable heads={[title, 'Gives']} rows={cells} />
