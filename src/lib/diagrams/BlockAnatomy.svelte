<script>
	import Diagram from '#lib/components/Diagram.svelte';
</script>

<Diagram title="Everything is a block" caption="Learn this shape once, and you can read any file. The address of this one is <code>aws_instance.rover</code>." w={920} h={236}>
	{#snippet children()}
		<rect x="180" y="52" width="560" height="142" rx="3" class="plain" />
		<g class="m" style="font-size:14px">
			<text x="200" y="84"><tspan class="h">resource</tspan> "aws_instance" "rover" {'{'}</text>
			<text x="220" y="108">instance_type = var.size</text>
			<text x="220" y="136">root_block_device {'{'}</text>
			<text x="240" y="158">volume_size = 20</text>
			<text x="220" y="180">{'}'}</text>
		</g>
		<path d="M232 70V38M330 70V38M432 70V38" class="line" />
		<text x="232" y="28" class="c b">block type</text><text x="338" y="28" class="c b">its type</text><text x="432" y="28" class="c b">your name</text>
		<path d="M212 104H166M212 132H166" class="line" />
		<text x="158" y="108" class="e b">argument</text><text x="158" y="136" class="e b">nested block</text><text x="158" y="153" class="e s">no equals sign</text>
		<path d="M412 104H756" class="line dash" /><text x="764" y="102" class="b">reference</text><text x="764" y="119" class="s">also sets the order</text>
		<text x="200" y="218" class="s">From elsewhere: <tspan class="m">aws_instance.rover.id</tspan>, or with a data source in front: <tspan class="m">data.aws_ami.debian.id</tspan></text>
	{/snippet}
</Diagram>
