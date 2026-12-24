<script>
	import Diagram from '#lib/components/Diagram.svelte';
	const steps = [['Pull request', 'someone changes code', 'plain'], ['Plan', 'read-only role', 'ghost'], ['Review', 'code and plan', 'plain'], ['Merge', 'to main', 'plain'], ['Plan again, apply', 'role that can write', 'soil']];
</script>

<Diagram title="From pull request to production" caption="Plan again after merging: the world may have changed since the review. Then apply exactly that saved plan." w={920} h={108}>
	{#snippet children({ arrow })}
		{#each steps as [name, note, cls], i}
			<rect x={10 + i * 186} y="24" width="152" height="58" rx="3" class={cls} />
			<text x={86 + i * 186} y="49" class="c b">{name}</text><text x={86 + i * 186} y="68" class="c s">{note}</text>
			{#if i < 4}<path d="M{164 + i * 186} 53H{192 + i * 186}" class="line" marker-end={arrow} />{/if}
		{/each}
	{/snippet}
</Diagram>
