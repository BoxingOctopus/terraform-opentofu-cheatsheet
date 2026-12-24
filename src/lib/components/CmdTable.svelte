<script>
	// A reference table. The first column is code and copies on click, unless `prose` is set.
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';
	import { copyText } from '#lib/copy.js';
	import { command, tool } from '#lib/tool.svelte.js';

	/** @type {import('#lib/types.js').TableData} */
	let { heads, rows, prose = false } = $props();
	let copied = $state('');
	// Rows about something only one tool has keep its name.
	let shown = $derived(rows.map((r) => (r.some((c) => c.includes('class="tag')) ? r : r.map((c) => command(c, tool.current)))));

	/** @param {string} text */
	async function copy(text) {
		// The clicked cell is a focused <button> with the code inside.
		const el = document.activeElement?.querySelector('code') ?? undefined;
		if (await copyText(text, el)) {
			copied = text;
			setTimeout(() => copied === text && (copied = ''), 1200);
		}
	}
</script>

<div class="cmd-table">
	<Table hoverable>
		<TableHead>{#each heads as h, i (i)}<TableHeadCell>{h}</TableHeadCell>{/each}</TableHead>
		<TableBody>
			{#each shown as [cmd, ...rest], n (n)}
				<TableBodyRow>
					{#if prose}
						<TableBodyCell class="min-[561px]:w-[24%] font-semibold">{cmd}</TableBodyCell>
					{:else}
						<TableBodyCell class="cmd {heads.length > 2 ? 'min-[561px]:w-[30%]' : 'min-[561px]:w-[42%]'} {copied === cmd ? 'copied' : ''}" title="Copy" onclick={() => copy(cmd)}><code>{cmd}</code></TableBodyCell>
					{/if}
					{#each rest as cell, i (i)}<TableBodyCell data-label={rest.length > 1 ? heads[i + 1] : undefined}>{@html cell}</TableBodyCell>{/each}
				</TableBodyRow>
			{/each}
		</TableBody>
	</Table>
</div>
