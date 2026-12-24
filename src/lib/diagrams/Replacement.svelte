<script>
	import Diagram from '#lib/components/Diagram.svelte';
</script>

<Diagram title="Replacing something" caption="The default leaves a gap. <code>create_before_destroy</code> closes it, as long as two can exist at once." w={920} h={190}>
	{#snippet children({ arrow })}
		<text x="150" y="44" class="e b">Default</text><text x="150" y="61" class="e m w">-/+</text>
		<rect x="170" y="28" width="250" height="36" rx="3" class="soil" /><text x="295" y="51" class="c">old one</text>
		<rect x="426" y="28" width="148" height="36" rx="3" class="plain dash" /><text x="500" y="51" class="c w b">nothing</text>
		<rect x="580" y="28" width="320" height="36" rx="3" class="green" /><text x="740" y="51" class="c">new one</text>
		<text x="150" y="112" class="e b">Create first</text><text x="150" y="129" class="e m h">+/-</text>
		<rect x="170" y="88" width="430" height="32" rx="3" class="soil" /><text x="295" y="109" class="c">old one</text>
		<rect x="426" y="124" width="474" height="32" rx="3" class="green" /><text x="740" y="145" class="c">new one</text>
		<text x="513" y="109" class="c s">both</text>
		<path d="M170 176H896" class="line" marker-end={arrow} /><text x="150" y="180" class="e s">time</text>
	{/snippet}
</Diagram>
