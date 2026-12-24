<script>
	import Diagram from '#lib/components/Diagram.svelte';
	const top = [[60, '2014', 'First release', ''], [330, 'Aug 2023', 'License changes', 'from MPL to BUSL'], [620, 'Feb 2025', 'IBM buys', 'HashiCorp'], [850, 'Oct 2026', 'Terraform 1.17', '']];
	const bottom = [[420, 'Sep 2023', 'Joins the', 'Linux Foundation'], [530, 'Jan 2024', 'OpenTofu 1.6,', 'ready to use'], [660, 'Apr 2025', 'Joins the CNCF', ''], [800, 'Sep 2026', 'OpenTofu 1.13', '']];
</script>

<Diagram title="One project, then two" caption="OpenTofu started from the last open source version, 1.5. Both have added things since, so equal version numbers don’t mean equal features." w={920} h={250}>
	{#snippet children()}
		<path d="M20 96H900" style="fill:none;stroke:var(--d-violet-line);stroke-width:5" />
		<path d="M330 96C360 96 360 158 396 158H900" style="fill:none;stroke:var(--d-sun-line);stroke-width:5" />
		{#each top as [x, date, a, b]}
			<circle cx={x} cy="96" r="8" class="violet" />
			<text {x} y={b ? 40 : 56} class="c b">{a}</text>{#if b}<text {x} y="57" class="c">{b}</text>{/if}<text {x} y="76" class="c s">{date}</text>
		{/each}
		{#each bottom as [x, date, a, b]}
			<circle cx={x} cy="158" r="8" class="sun" />
			<text {x} y="187" class="c s">{date}</text><text {x} y="207" class="c b">{a}</text>{#if b}<text {x} y="224" class="c">{b}</text>{/if}
		{/each}
	{/snippet}
</Diagram>
