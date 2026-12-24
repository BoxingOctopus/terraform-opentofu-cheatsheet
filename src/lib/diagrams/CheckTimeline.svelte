<script>
	import Diagram from '#lib/components/Diagram.svelte';
	const steps = [['validation', 'Is this input OK?', 'plain'], ['precondition', 'Safe to start?', 'green'], ['Change it', 'create, update', 'soil'], ['postcondition', 'Did it work?', 'green'], ['check', 'All well?', 'ghost']];
</script>

<Diagram title="When each condition runs" caption="Anything already known is checked during <code>plan</code>. The rest waits for <code>apply</code>." w={920} h={150}>
	{#snippet children({ arrow })}
		{#each steps as [name, note, cls], i}
			<rect x={10 + i * 186} y="20" width="148" height="58" rx="3" class={cls} />
			<text x={84 + i * 186} y="45" class="c b">{name}</text><text x={84 + i * 186} y="64" class="c s">{note}</text>
			{#if i < 4}<path d="M{160 + i * 186} 49H{192 + i * 186}" class="line" marker-end={arrow} />{/if}
		{/each}
		<path d="M10 92V100H716V92" class="line-hot" /><text x="363" y="122" class="c w b">Stops the run</text>
		<path d="M754 92V100H902V92" class="line" /><text x="828" y="122" class="c h b">Only warns</text>
	{/snippet}
</Diagram>
