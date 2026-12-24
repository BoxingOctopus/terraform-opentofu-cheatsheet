<script>
	import Diagram from '#lib/components/Diagram.svelte';
</script>

<Diagram title="In through variables, out through outputs" caption="The root can’t see a module’s resources, and the module can’t see the root’s variables." w={920} h={214}>
	{#snippet children({ arrow, hot })}
		<rect x="20" y="24" width="260" height="170" rx="3" class="plain" /><text x="36" y="48" class="b">Root module</text>
		<text x="36" y="80" class="m">module "base" {'{'}</text><text x="50" y="100" class="m">source = "./modules/base"</text><text x="50" y="120" class="m">crew   = 6</text><text x="36" y="140" class="m">{'}'}</text>
		<text x="36" y="176" class="m">module.base.label</text>
		<rect x="440" y="24" width="460" height="170" rx="3" class="green" /><text x="456" y="48" class="b">modules/base</text>
		<rect x="460" y="96" width="130" height="36" rx="3" class="plain" /><text x="525" y="118" class="c m">var.crew</text>
		<rect x="672" y="64" width="208" height="46" rx="3" class="soil" /><text x="776" y="84" class="c b">Its resources</text><text x="776" y="101" class="c s">only visible in here</text>
		<rect x="460" y="152" width="130" height="32" rx="3" class="plain" /><text x="525" y="172" class="c m">output "label"</text>
		<path d="M160 116H452" class="line" marker-end={arrow} />
		<path d="M592 110L664 92" class="line" marker-end={arrow} />
		<path d="M776 112V169H598" class="line-hot" marker-end={hot} /><path d="M456 172H176" class="line-hot" marker-end={hot} />
	{/snippet}
</Diagram>
