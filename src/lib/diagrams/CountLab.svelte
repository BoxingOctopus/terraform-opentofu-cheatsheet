<script>
	// Remove someone from the list and see what each way of numbering makes of it.
	const crew = ['ada', 'lin', 'sam', 'zoe'];
	let gone = $state(/** @type {string[]} */ (['ada']));
	let left = $derived(crew.filter((c) => !gone.includes(c)));

	/** @param {string} key @param {string} was @param {string} [now] */
	const row = (key, was, now) => ({ key, was, now, v: /** @type {'keep' | 'destroy' | 'replace'} */ (now === undefined ? 'destroy' : now === was ? 'keep' : 'replace') });
	let plans = $derived([
		{ title: 'count = length(var.crew)', rows: crew.map((was, i) => row(`bunk[${i}]`, was, left[i])) },
		{ title: 'for_each = toset(var.crew)', rows: crew.map((was) => row(`bunk["${was}"]`, was, left.includes(was) ? was : undefined)) }
	]);

	const symbol = { keep: ' ', destroy: '-', replace: '-/+' };
	const tally = (/** @type {{ v: string }[]} */ rows) => {
		const n = (/** @type {string} */ v) => rows.filter((r) => r.v === v).length;
		return n('replace') + n('destroy') ? `Plan: ${n('replace')} to add, 0 to change, ${n('replace') + n('destroy')} to destroy.` : 'No changes.';
	};

	const toggle = (/** @type {string} */ c) => (gone = gone.includes(c) ? gone.filter((g) => g !== c) : [...gone, c]);
</script>

<figure class="lab">
	<figcaption class="grid gap-1">
		<h3>Try it: who loses their bunk?</h3>
		<p class="text-sm text-muted">Each crew member has a bunk. Take someone off the list and compare the two plans.</p>
	</figcaption>
	<div class="crew" role="group" aria-label="Crew list">
		{#each crew as c (c)}
			<button type="button" aria-pressed={!gone.includes(c)} onclick={() => toggle(c)}>{c}</button>
		{/each}
	</div>
	<div class="plans" aria-live="polite">
		{#each plans as { title, rows } (title)}
			<div class="plan-box">
				<code class="how">{title}</code>
				<ul>
					{#each rows as r (r.key)}
						<li class={r.v}><b>{symbol[r.v]}</b><span>{r.key}</span><em>{r.v === 'replace' ? `${r.was} → ${r.now}` : r.v === 'destroy' ? `${r.was} → gone` : r.was}</em></li>
					{/each}
				</ul>
				<strong>{tally(rows)}</strong>
			</div>
		{/each}
	</div>
	<p class="text-sm text-muted">Use <code>for_each</code> for things with names, and <code>count</code> for “zero or one” and for truly identical copies.</p>
</figure>

<style>
	.lab { display: grid; gap: 14px; padding: 16px; margin: 0; background: var(--surface); border: 1px solid var(--rule); border-radius: var(--radius); }
	.crew { display: flex; flex-wrap: wrap; gap: 8px; }
	button { padding: 8px 16px; font: 500 14px var(--font-mono); font-stretch: 75%; border-radius: var(--radius); border: 1.5px solid var(--plan); background: var(--d-green); color: var(--fg); cursor: pointer; }
	button[aria-pressed='false'] { background: none; border-style: dashed; border-color: var(--muted); color: var(--muted); text-decoration: line-through; }
	.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 16px; }
	.plan-box { display: grid; gap: 10px; align-content: start; padding: 14px; background: var(--slab); border: 1px solid var(--rule); border-radius: var(--radius); }
	.how { justify-self: start; }
	ul { display: grid; gap: 4px; padding: 0; list-style: none; font: 400 12.5px/1.6 var(--font-mono); font-stretch: 75%; }
	li { display: grid; grid-template-columns: 34px 1fr auto; padding: 3px 8px; border-radius: 2px; }
	li b { white-space: pre; }
	em { font-style: normal; }
	.replace, .destroy { background: var(--warn-bg); color: var(--warn); }
	.plan-box strong { font: 600 12.5px var(--font-mono); font-stretch: 75%; }
</style>
