<script>
	import Diagram from '#lib/components/Diagram.svelte';
	const cols = [
		{ x: 20, name: 'moved', before: 'x.a', after: 'x.dome', note: 'New address, same object' },
		{ x: 325, name: 'import', before: '', after: 'x.dome', note: 'Existing object, new address' },
		{ x: 630, name: 'removed', before: 'x.dome', after: '', note: 'No address, object lives on' }
	];
</script>

<Diagram title="Only the address changes" caption="State ties an address to a real object. These three blocks change the tie and leave the object alone." w={920} h={206}>
	{#snippet children({ arrow })}
		{#each cols as c}
			<text x={c.x} y="20" class="b">{c.name}</text>
			{#if c.before}<rect x={c.x} y="34" width="110" height="34" rx="3" class="plain" /><text x={c.x + 55} y="55" class="c m">{c.before}</text>{/if}
			{#if c.after}<rect x={c.x + 160} y="34" width="110" height="34" rx="3" class="green" /><text x={c.x + 215} y="55" class="c m">{c.after}</text>{/if}
			{#if c.before && c.after}<path d="M{c.x + 114} 51H{c.x + 154}" class="line" marker-end={arrow} />{/if}
			<rect x={c.x + 75} y="122" width="120" height="40" rx="3" class="soil" /><text x={c.x + 135} y="147" class="c">real object</text>
			{#if c.before}<path d="M{c.x + 60} 70L{c.x + 108} 120" class="line-hot dash" />{/if}
			{#if c.after}<path d="M{c.x + 210} 70L{c.x + 164} 118" class="line" marker-end={arrow} />{/if}
			<text x={c.x + 135} y="188" class="c s">{c.note}</text>
		{/each}
	{/snippet}
</Diagram>
