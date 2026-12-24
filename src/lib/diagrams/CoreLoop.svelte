<script>
	import Diagram from '#lib/components/Diagram.svelte';
	const steps = [['Write', '.tf files'], ['init', 'get providers'], ['plan', 'compare'], ['apply', 'change'], ['Real world', 'AWS, GitHub, DNS…']];
</script>

<Diagram title="The loop" caption="After the first <code>init</code>, you go round between writing, planning and applying." w={920} h={190}>
	{#snippet children({ arrow, hot })}
		{#each steps as [name, note], i}
			<rect x={10 + i * 186} y="52" width="148" height="58" rx="3" class={i === 4 ? 'soil' : i === 2 ? 'ghost' : 'green'} />
			<text x={84 + i * 186} y="77" class="c b">{name}</text><text x={84 + i * 186} y="97" class="c s">{note}</text>
			{#if i < 4}<path d="M{160 + i * 186} 81H{192 + i * 186}" class={i === 3 ? 'line-hot' : 'line'} marker-end={i === 3 ? hot : arrow} />{/if}
		{/each}
		<path d="M642 50V26H84V48" class="line dash" marker-end={arrow} /><text x="363" y="18" class="c s">next change</text>
		<rect x="382" y="140" width="334" height="38" rx="3" class="soil" /><text x="549" y="164" class="c b">State: what it built last time</text>
		<path d="M456 138V114" class="line" marker-end={arrow} /><text x="446" y="131" class="e s">reads</text>
		<path d="M642 112V136" class="line-hot" marker-end={hot} /><text x="652" y="131" class="s">writes</text>
	{/snippet}
</Diagram>
