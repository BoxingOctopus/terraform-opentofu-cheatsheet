import { header, parseConsole, relineError, shown } from './parse-samples.js';

// Every file in /samples. `npm run test:samples` runs them with both tools, so what the site
// shows is what Terraform and OpenTofu do.
const files = /** @type {Record<string, string>} */ (
	import.meta.glob(['../../samples/**/*', '!**/*.tfconsole'], { query: '?raw', import: 'default', eager: true })
);
const read = (/** @type {string} */ path) => files[`../../samples/${path}`];

/**
 * A sample by folder ("state/moved"), or one of its files ("modules/call/modules/base/main.tf").
 * @param {string} key @returns {import('./parse-samples.js').Sample}
 */
export function getSample(key) {
	const [page, name, ...rest] = key.split('/');
	const dir = `${page}/${name}`;
	const main = read(`${dir}/main.tf`);
	const source = rest.length ? read(`${dir}/${rest.join('/')}`) : main;
	if (!main || !source) throw new Error(`No sample "${key}" in /samples`);

	const { mode, only } = header(main);
	const code = shown(source);
	if (rest.length && mode !== 'test') return { code, output: '', kind: '', only };
	const fix = (/** @type {string | undefined} */ t) => (t === undefined ? undefined : relineError(t.trimEnd(), main));
	return {
		code,
		output: fix(read(`${dir}/expected.txt`)) ?? '',
		outputTofu: fix(read(`${dir}/expected.tofu.txt`)),
		kind: mode === 'fails' ? 'error' : mode === 'plan' ? 'plan' : mode === 'test' ? 'test' : 'output',
		only
	};
}

/** The expressions in samples/console/<name>.tfconsole with their values. @param {string} name */
export function getConsole(name) {
	const expected = read(`console/${name}.expected.txt`);
	if (!expected) throw new Error(`No samples/console/${name}.expected.txt`);
	return parseConsole(expected);
}
