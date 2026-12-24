<script>
	import Diagram from '#lib/components/Diagram.svelte';
	const rows = [['default in the variable block', ''], ['TF_VAR_env', 'environment variable'], ['terraform.tfvars', 'loaded by itself'], ['*.auto.tfvars', 'in alphabetical order'], ['-var and -var-file', 'the last one on the line wins']];
</script>

<Diagram title="Who wins" caption="If a variable is set in several places, the highest step counts. Maps aren’t merged: the winner replaces the whole value." w={920} h={226}>
	{#snippet children({ arrow })}
		{#each rows as [name, note], i}
			<rect x={40 + i * 156} y={174 - i * 34} width={880 - 40 - i * 156} height="34" class={i === 4 ? 'green' : i % 2 ? 'plain' : 'soil'} />
			<text x={54 + i * 156} y={196 - i * 34} class={i ? 'm' : 'b'}>{name}</text>
		{/each}
		{#each rows.slice(1, 4) as [, note], i}<text x="866" y={162 - i * 34} class="e s">{note}</text>{/each}
		<text x="664" y="26" class="s">{rows[4][1]}</text>
		<path d="M18 206V44" class="line" marker-end={arrow} />
	{/snippet}
</Diagram>
