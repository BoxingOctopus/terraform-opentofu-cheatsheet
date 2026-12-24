<script>
	import Diagram from '#lib/components/Diagram.svelte';
	const boxes = [[30, 88, 'aws_vpc'], [270, 30, 'aws_subnet'], [270, 146, 'aws_security_group'], [270, 88, 'aws_internet_gateway'], [540, 30, 'aws_db_instance'], [540, 118, 'aws_instance'], [770, 118, 'aws_route53_record']];
</script>

<Diagram title="References make the graph" caption="Things in the same column don’t need each other, so they’re created together. Destroying goes from right to left. To see yours, run <code>terraform graph</code>." w={940} h={214}>
	{#snippet children({ arrow })}
		{#each ['1', '2', '3', '4'] as n, i}<text x={[105, 355, 615, 850][i]} y="16" class="c s">step {n}</text>{/each}
		{#each boxes as [x, y, name]}
			<rect {x} {y} width="170" height="38" rx="3" class="green" /><text x={Number(x) + 85} y={Number(y) + 23} class="c m">{name}</text>
		{/each}
		<path d="M202 100L264 56" class="line" marker-end={arrow} /><path d="M202 107H264" class="line" marker-end={arrow} /><path d="M202 114L264 160" class="line" marker-end={arrow} />
		<path d="M442 49H534" class="line" marker-end={arrow} /><path d="M442 56L534 126" class="line" marker-end={arrow} />
		<path d="M442 158L534 142" class="line" marker-end={arrow} /><path d="M712 137H764" class="line" marker-end={arrow} />
	{/snippet}
</Diagram>
