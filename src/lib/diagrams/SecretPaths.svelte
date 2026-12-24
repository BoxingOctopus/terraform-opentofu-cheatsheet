<script>
	import Diagram from '#lib/components/Diagram.svelte';
	const cols = ['On screen', 'In a saved plan', 'In the state', 'At the provider'];
	const rows = [
		['A normal value', ['yes', 'yes', 'yes', 'yes']],
		['sensitive = true', ['no', 'yes', 'yes', 'yes']],
		['ephemeral + write-only', ['no', 'no', 'no', 'yes']]
	];
</script>

<Diagram title="Who gets to see the password" caption="OpenTofu’s <a href='/state#encryption'>encryption</a> protects the two in the middle. Leaving the secret out protects them everywhere." w={920} h={190}>
	{#snippet children()}
		{#each cols as c, i}<text x={330 + i * 164} y="24" class="c b">{c}</text>{/each}
		{#each rows as [name, cells], r}
			<text x="230" y={64 + r * 50} class="e {r ? 'm' : 'b'}">{name}</text>
			{#each cells as v, i}
				<rect x={256 + i * 164} y={40 + r * 50} width="148" height="38" rx="3" class={v === 'no' ? 'ghost' : i === 3 ? 'green' : 'soil'} />
				<text x={330 + i * 164} y={64 + r * 50} class="c {v === 'no' ? 'h' : ''}">{v === 'no' ? 'hidden' : i === 3 ? 'where it belongs' : 'readable'}</text>
			{/each}
		{/each}
	{/snippet}
</Diagram>
