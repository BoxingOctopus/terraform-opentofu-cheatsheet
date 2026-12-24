<script>
	/** How many of the eight things have been built. The last of them is built as the page opens. @type {{ stage: number }} */
	let { stage } = $props();

	const names = ['', 'antenna', 'domes', 'lake', 'modules', 'turbine', 'pipeline', 'flags', 'forest'];
	// Where each label points: x, y, and whether the text ends or starts there.
	const pins = [[0, 0], [1200, 106], [968, 240], [1180, 284], [1016, 176], [1450, 84], [1290, 210], [1330, 112], [1440, 222]];
	const trees = [[1312, 26], [1342, 36], [1376, 30], [1408, 42], [1446, 34], [1482, 44], [1520, 32], [1556, 40]];

	let [x, y] = $derived(pins[stage]);

	const state = (/** @type {number} */ n) => (n < stage ? 'built' : n === stage ? 'new' : 'plan');
</script>

<svg class="scene" viewBox="0 0 1600 360" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
	<path class="peak" d="M860 360L1130 132Q1150 116 1176 116Q1200 128 1236 122T1300 116Q1322 116 1342 130L1600 276V360z" />

	<g class="r2">
		<path d="M1050 360C1080 300 1090 198 1150 190H1600V360z" />
		<path class="contour" d="M1062 360C1090 304 1102 212 1156 204H1600M1076 360C1100 312 1114 228 1162 220H1600" />
	</g>
	<g class={state(1)}>
		<path class="metal-line" d="M1200 190V126M1188 190L1200 160L1212 190" />
		<path class="metal" d="M1182 118A20 20 0 0 0 1214 140z" />
		<path class="metal-line" d="M1198 129L1210 115" />
	</g>
	<g class={state(7)}>
		<path class="metal-line" d="M1310 190V134M1350 190V146" />
		<path class="tf" d="M1310 134H1342L1334 145L1342 156H1310z" />
		<path class="tofu" d="M1350 146H1382L1374 157L1382 168H1350z" />
	</g>
	<g class={state(5)}>
		<path class="white" d="M1447 190L1449 112H1453L1455 190z" />
		<g class="spin"><path class="white" d="M1451 112L1447 74Q1451 66 1455 74z" /><path class="white" d="M1451 112L1486 128Q1491 135 1482 135z" /><path class="white" d="M1451 112L1420 135Q1411 135 1416 128z" /></g>
	</g>

	<g class="r1">
		<path d="M800 360C850 330 870 252 930 245H1600V360z" />
		<path class="contour" d="M826 360C868 336 888 268 938 260H1600M850 360C886 340 900 284 944 276H1600" />
	</g>
	<g class={state(4)}>
		<rect class="white" x="966" y="217" width="48" height="28" rx="3" /><rect class="white" x="1018" y="217" width="48" height="28" rx="3" /><rect class="white" x="992" y="186" width="48" height="28" rx="3" />
		<path class="glass" d="M974 225H986V235H974zM994 225H1006V235H994zM1026 225H1038V235H1026zM1046 225H1058V235H1046zM1000 194H1012V204H1000zM1020 194H1032V204H1020z" />
	</g>
	<g class={state(6)}>
		<path class="metal-line" d="M1170 245V228M1230 245V228M1290 245V228M1350 245V228M1410 245V228" />
		<path class="pipe" d="M1140 218H1440V230H1140z" />
		<path class="metal" d="M1194 214H1204V234H1194zM1254 214H1264V234H1254zM1314 214H1324V234H1314zM1374 214H1384V234H1374z" />
	</g>

	<g class="r3">
		<path d="M0 342H470C590 342 640 306 720 300H1600V360H0z" />
		<path class="contour" d="M480 360C610 356 660 322 730 316H1600M640 360C680 350 700 336 740 332H1600" />
	</g>
	<g class={state(2)}>
		<path class="glass" d="M926 300A42 42 0 0 1 1010 300z" /><path class="glass" d="M1004 300A24 24 0 0 1 1052 300z" />
		<path class="leaf" d="M966 300V284Q954 284 953 272Q965 272 968 282Q971 268 984 268Q983 282 970 286V300z" />
	</g>
	<g class={state(3)}><path class="water" d="M1086 300H1274Q1262 326 1200 328T1112 318Q1092 312 1086 300z" /></g>
	<g class={state(8)}>
		{#each trees as [x, h] (x)}
			<path class="trunk" d="M{x - 2} 304V{300 - h * 0.5}H{x + 2}V304z" /><path class="leaf" d="M{x} {300 - h * 1.7}L{x + h * 0.44} {294 - h * 0.3}H{x - h * 0.44}z" />
		{/each}
	</g>

	{#if stage === 0}
		<text x="1560" y="46" class="label end">Plan: 8 to add, 0 to change, 0 to destroy.</text>
	{:else}
		<path class="pin" d="M{x} {y - 6}V{y - 24}" />
		<text {x} y={y - 32} class="label mid">+ {names[stage]}</text>
		{#if stage === 8}<text x="1560" y="46" class="label end">Apply complete! Resources: 8 added.</text>{/if}
	{/if}
</svg>

<style>
	.scene { position: absolute; right: 0; bottom: 0; width: 100%; height: 100%; max-height: 420px; z-index: -1; }
	.scene > g > path, .peak { transition: none; }
	.peak { fill: color-mix(in oklab, color-mix(in oklab, var(--rock-wet-2) var(--p), var(--rock-dry-2)) 38%, color-mix(in oklab, var(--low-wet) var(--p), var(--low-dry))); }
	.r2 path { fill: color-mix(in oklab, var(--rock-wet-2) var(--p), var(--rock-dry-2)); }
	.r1 path { fill: color-mix(in oklab, var(--rock-wet) var(--p), var(--rock-dry)); }
	.r3 path { fill: color-mix(in oklab, var(--rock-wet-3) var(--p), var(--rock-dry-3)); }
	.scene .contour { fill: none; stroke: rgb(0 0 0 / 0.16); stroke-width: 1.5; }

	.white { fill: #fdfaf4; }
	.glass { fill: #a8dbe6; }
	.metal { fill: #5d6b70; }
	.metal-line { fill: none; stroke: #5d6b70; stroke-width: 3; }
	.pipe { fill: #e9c9a8; }
	.water { fill: #3f9fc0; }
	.leaf { fill: #2f7a43; }
	.trunk { fill: #6b4a33; }
	.tf { fill: #7b42bc; }
	.tofu { fill: #ffda18; }

	/* Planned, not built: only an outline. */
	.plan path, .plan rect { fill: rgb(255 255 255 / 0.12); stroke: var(--hero-plan); stroke-width: 1.8; stroke-dasharray: 5 4; }
	.plan .metal-line { fill: none; }
	.new { animation: apply 0.9s 0.25s ease-out backwards; }
	@keyframes apply { from { opacity: 0; translate: 0 10px; } }
	.built .spin, .new .spin { transform-origin: 1451px 112px; animation: spin 9s linear infinite; }
	@keyframes spin { to { rotate: 360deg; } }

	.label { font: 600 14px var(--font-mono); font-stretch: 75%; fill: var(--hero-plan); paint-order: stroke; stroke: color-mix(in oklab, var(--low-wet) var(--p), var(--low-dry)); stroke-width: 7px; stroke-linejoin: round; }
	.end { stroke: none; }
	.mid { text-anchor: middle; }
	.end { text-anchor: end; }
	.pin { stroke: var(--hero-plan); stroke-width: 1.8; }
	@media (max-width: 1080px) {
		.scene { height: 200px; }
		.label { font-size: 22px; }
	}
	@media (max-width: 480px) { .scene { height: 172px; } .label { font-size: 26px; } }
</style>
