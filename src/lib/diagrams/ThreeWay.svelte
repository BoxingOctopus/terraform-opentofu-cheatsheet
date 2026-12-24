<script>
	import Diagram from '#lib/components/Diagram.svelte';
</script>

<Diagram title="Three versions of the truth" caption="A plan first refreshes the state from the real world, then compares it with your code. What’s in the real world but not in the state is invisible to it." w={920} h={210}>
	{#snippet children({ arrow, hot })}
		<rect x="20" y="66" width="210" height="70" rx="3" class="green" /><text x="125" y="96" class="c b">Your code</text><text x="125" y="116" class="c s">what you want</text>
		<rect x="355" y="66" width="210" height="70" rx="3" class="plain" /><text x="460" y="96" class="c b">State</text><text x="460" y="116" class="c s">what it remembers</text>
		<rect x="690" y="66" width="210" height="70" rx="3" class="soil" /><text x="795" y="96" class="c b">Real world</text><text x="795" y="116" class="c s">what’s there</text>
		<path d="M688 90H571" class="line" marker-end={arrow} /><text x="629" y="80" class="c m">refresh</text>
		<path d="M353 101H236" class="line" marker-start={arrow} marker-end={arrow} /><text x="294" y="90" class="c m">plan</text>
		<path d="M125 138V184H795V142" class="line-hot" marker-end={hot} /><text x="290" y="176" class="c m">apply</text>
		<path d="M460 184V142" class="line-hot" marker-end={hot} />
		<path d="M565 60C600 24 655 24 690 60" class="line-hot dash" /><text x="628" y="24" class="c s">different? That’s drift</text>
	{/snippet}
</Diagram>
