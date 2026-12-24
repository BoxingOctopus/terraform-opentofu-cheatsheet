import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { header, parseConsole, relineError, shown, squash } from './parse-samples.js';
import { highlight, highlightPlan } from './highlight.js';

const samples = new URL('../../samples/', import.meta.url);
const plain = (/** @type {string} */ html) => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

test('takes the shown part and reads the header', () => {
	const src = '# check: plan, tofu only\n# show\na = 1\n# end\n';
	assert.equal(shown(src), 'a = 1');
	assert.deepEqual(header(src), { mode: 'plan', only: 'tofu' });
	assert.equal(shown('a = 1\n'), 'a = 1');
	assert.deepEqual(header('a = 1\n'), { mode: '', only: undefined });
});

test('console values go on one line', () => {
	assert.equal(squash('tolist([\n  "a",\n  "b",\n])'), 'tolist(["a", "b"])');
	assert.equal(squash('{\n  "a" = 1\n  "b" = 2\n}'), '{ "a" = 1, "b" = 2 }');
	assert.equal(squash('tolist([\n  {\n    "id" = "1"\n  },\n])'), 'tolist([{ "id" = "1" }])');
	assert.equal(squash('[]'), '[]');
	assert.deepEqual(parseConsole('a\n1\nb\n2\n'), [['a', '1'], ['b', '2']]);
});

test('errors get the line numbers of the shown code', () => {
	const src = '# check: fails\n# show\nx\n# end\n';
	assert.equal(relineError('  on main.tf line 12, in x:\n  12:   y\nrule at main.tf:7,3-13.', src), '  on main.tf line 10, in x:\n  10:   y\nrule at main.tf:5,3-13.');
});

test('highlighting escapes HTML and keeps the text of every sample intact', () => {
	for (const file of readdirSync(samples, { recursive: true, encoding: 'utf8' })) {
		if (!/\.(tf|hcl|tofu)$/.test(file)) continue;
		const code = shown(readFileSync(new URL(file, samples), 'utf8'));
		const html = highlight(code);
		assert.ok(!/<(?!\/?span)/.test(html), file);
		assert.equal(plain(html), code, file);
	}
});

test('tells blocks, arguments, references and functions apart', () => {
	const html = highlight('resource "a_b" "c" {\n  n = upper(var.x) # hi\n}');
	assert.match(html, /hl-kw">resource</);
	assert.match(html, /hl-str">"a_b"</);
	assert.match(html, /hl-key">n</);
	assert.match(html, /hl-fn">upper</);
	assert.match(html, /hl-ref">var</);
	assert.match(html, /hl-com"># hi</);
});

test('plan lines are coloured by their symbol', () => {
	const html = highlightPlan('  # x will be created\n  + a\n  - b\n  ~ c\n-/+ d\nPlan: 1 to add');
	for (const cls of ['head', 'add', 'del', 'mod', 'swap', 'sum']) assert.match(html, new RegExp(`pl-${cls}`));
});
