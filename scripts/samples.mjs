// Runs every sample in /samples with both Terraform and OpenTofu, and compares what they print
// with the expected*.txt files next to them. Those files are what the site shows.
//
//   npm run test:samples                  check everything
//   npm run test:samples -- gotchas       only samples whose path contains "gotchas"
//   npm run test:samples -- --bless       write the expected files
//
// The first line of a sample's main.tf says how to check it, e.g. "# check: plan, tofu only".
// A before/ folder is applied first, to give the sample some state to start from.
// Needs `terraform` and `tofu` on the PATH. Nothing is created outside a temporary folder.
import { execFile } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { squash } from '../src/lib/parse-samples.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '../samples');
const args = process.argv.slice(2);
const bless = args.includes('--bless');
const filters = args.filter((a) => !a.startsWith('--'));
const TOOLS = /** @type {const} */ (['terraform', 'tofu']);

// Added to samples that use these providers without naming a version.
const VERSIONS = { aws: '6.75.0', http: '3.6.3', local: '2.9.1', random: '3.9.1' };
/** @param {string[]} names */
const requirements = (names) =>
	`terraform {\n  required_providers {\n${names.map((n) => `    ${n} = { source = "hashicorp/${n}", version = "${VERSIONS[/** @type {keyof typeof VERSIONS} */ (n)]}" }`).join('\n')}\n  }\n}\n`;

const tmp = mkdtempSync(join(tmpdir(), 'samples-'));
const plugins = join(tmp, 'plugins');
mkdirSync(plugins);
/** @type {NodeJS.ProcessEnv} */
const env = {
	...process.env,
	TF_PLUGIN_CACHE_DIR: plugins,
	TF_IN_AUTOMATION: '1',
	CHECKPOINT_DISABLE: '1',
	NO_COLOR: '1',
	// The AWS provider wants credentials before it will plan. Samples never call AWS.
	AWS_ACCESS_KEY_ID: 'test',
	AWS_SECRET_ACCESS_KEY: 'test',
	AWS_EC2_METADATA_DISABLED: 'true'
};

/** @param {string} tool @param {string[]} argv @param {string} cwd @param {string} [input] @returns {Promise<{ ok: boolean, text: string }>} */
function run(tool, argv, cwd, input) {
	return new Promise((done) => {
		const child = execFile(tool, argv, { cwd, env, maxBuffer: 1 << 26 }, (err, stdout, stderr) => done({ ok: !err, text: stdout + stderr }));
		child.stdin?.end(input ?? '');
	});
}

// The one id the samples spell out, in the import examples.
const LANDING = '9f3c1f6e-2f0b-4b7a-8a39-0d6a4c1e7b52';

/** Both tools print nearly the same thing, so OpenTofu's name is swapped for Terraform's. @param {string} text */
const normalise = (text) =>
	text
		.replace(/\x1b\[[0-9;]*m/g, '')
		.replace(/OpenTofu/g, 'Terraform')
		.replace(/\btofu (?=[a-z-]+)/g, 'terraform ')
		.replace(/^.*: Refreshing state\.\.\..*\n/gm, '')
		.replace(/[ \t]+$/gm, '')
		.trim();

/** Random ids become fixed ones, in the order they appear. @param {string} text */
function steady(text) {
	/** @type {string[]} */
	const seen = [];
	return text.replace(/\b[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}\b/g, (id) => {
		if (id === LANDING) return id;
		if (!seen.includes(id)) seen.push(id);
		return `${seen.indexOf(id) + 1}c9e4a70-5b1d-4f3e-8a26-d07f1b6c2e95`;
	});
}

/** The changes and the summary line. @param {string} text */
function planBody(text) {
	const unframed = text.replace(/^[│╷╵] ?/gm, '').replace(/\n{3,}/g, '\n\n').trim();
	const from = text.search(/^ {1,2}# /m);
	const plan = /^Plan: .*$/m.exec(text);
	const outputs = /^Changes to Outputs:\n(?: .*\n?)+/m.exec(text);
	const warning = /^Warning: [\s\S]*?(?=\n─|$(?![\s\S]))/m.exec(unframed);
	const changes = plan ? text.slice(from, plan.index + plan[0].length) : /^No changes\..*$/m.exec(text)?.[0];
	return [changes, outputs?.[0].trimEnd(), warning?.[0].trim()].filter(Boolean).join('\n\n');
}

/** An error without its frame. @param {string} text */
const unframe = (text) =>
	text
		.slice(Math.max(0, text.indexOf('Error:')))
		.replace(/^[│╷╵] ?/gm, '')
		.replace(/\n{3,}/g, '\n\n')
		.trim();

/** @param {string} dir @param {string} mode @param {string} tool */
async function check(dir, mode, tool) {
	const work = mkdtempSync(join(tmp, 'run-'));
	const base = ['-no-color', '-input=false'];
	/** @param {string[]} argv @param {string} [input] */
	const must = async (argv, input) => {
		const r = await run(tool, argv, work, input);
		if (!r.ok) throw new Error(`${tool} ${argv[0]} failed:\n${r.text}`);
		return normalise(r.text);
	};
	const pin = () => {
		const code = readdirSync(work, { recursive: true, encoding: 'utf8' })
			.filter((f) => /\.(tf|hcl)$/.test(f) && f !== 'providers.tf')
			.map((f) => readFileSync(join(work, f), 'utf8'))
			.join('\n');
		const used = Object.keys(VERSIONS).filter((n) => new RegExp(`"${n}[_"]`).test(code));
		rmSync(join(work, 'providers.tf'), { force: true });
		if (used.length && !/required_providers/.test(readdirSync(work).filter((f) => f.endsWith('.tf')).map((f) => readFileSync(join(work, f), 'utf8')).join(''))) {
			writeFileSync(join(work, 'providers.tf'), requirements(used));
		}
	};

	if (existsSync(join(dir, 'before'))) {
		cpSync(join(dir, 'before'), work, { recursive: true });
		pin();
		await must(['init', ...base]);
		await must(['apply', '-auto-approve', ...base]);
	}
	cpSync(dir, work, { recursive: true, filter: (p) => !/\/before$|expected.*\.txt$/.test(p) });
	pin();
	rmSync(join(work, 'before'), { recursive: true, force: true });

	if (mode === 'fails') {
		let text = '';
		for (const argv of [['init', ...base], ['validate', '-no-color'], ['plan', ...base]]) {
			const r = await run(tool, argv, work);
			text = r.text;
			if (!r.ok) return unframe(normalise(text));
		}
		throw new Error(`${tool} accepted a sample that should fail:\n${text}`);
	}

	await must(['init', ...base, ...(mode === 'validate' ? ['-backend=false'] : [])]);
	if (mode === 'validate') return void (await must(['validate', '-no-color']));
	if (mode === 'query') return void (await must(['validate', '-query', '-no-color']));
	if (mode === 'test') return must(['test', '-no-color']);
	if (mode === 'plan') return planBody(await must(['plan', ...base]));
	if (mode === 'apply') {
		await must(['apply', '-auto-approve', ...base]);
		const out = await must(['output', '-no-color']);
		return /No outputs found/.test(out) ? '' : out;
	}
	throw new Error(`Unknown check "${mode}"`);
}

/** Every expression in samples/console, with its value on the next line. @param {string} file @param {string} tool */
async function evaluate(file, tool) {
	const expressions = readFileSync(file, 'utf8').trim().split('\n');
	const results = await Promise.all(
		expressions.map(async (e) => {
			const work = mkdtempSync(join(tmp, 'run-')); // its own folder, because the console locks the state
			cpSync(join(root, 'console/main.tf'), join(work, 'main.tf'));
			const r = await run(tool, ['console'], work, e + '\n');
			if (!r.ok || /Error:/.test(r.text)) throw new Error(`${tool} console: ${e}\n${r.text}`);
			return squash(normalise(r.text));
		})
	);
	return expressions.map((e, i) => `${e}\n${results[i]}`).join('\n');
}

/** @type {{ name: string, tools: readonly string[], base: string, go: (tool: string) => Promise<string | void> }[]} */
const jobs = [];
for (const page of readdirSync(root, { withFileTypes: true })) {
	if (!page.isDirectory()) continue;
	if (page.name === 'console') {
		for (const f of readdirSync(join(root, 'console')).filter((f) => f.endsWith('.tfconsole'))) {
			const file = join(root, 'console', f);
			jobs.push({ name: `console/${f}`, tools: TOOLS, base: file.replace('.tfconsole', '.expected'), go: (tool) => evaluate(file, tool) });
		}
		continue;
	}
	for (const sample of readdirSync(join(root, page.name))) {
		const dir = join(root, page.name, sample);
		const head = /^# check: (\w+)(?:, (terraform|tofu) only)?\n/.exec(readFileSync(join(dir, 'main.tf'), 'utf8'));
		if (!head) throw new Error(`${dir}/main.tf has no "# check:" line`);
		jobs.push({ name: `${page.name}/${sample}`, tools: head[2] ? [head[2]] : TOOLS, base: join(dir, 'expected'), go: (tool) => check(dir, head[1], tool) });
	}
}

let failed = 0;
const queue = jobs.filter((j) => !filters.length || filters.some((f) => j.name.includes(f)));
const total = queue.length;

async function worker() {
	for (let job = queue.shift(); job; job = queue.shift()) {
		try {
			/** @type {string[]} */
			const seen = [];
			for (const tool of job.tools) {
				const text = steady((await job.go(tool)) ?? '');
				// expected.txt holds what both print. OpenTofu gets its own file where it differs.
				const own = `${job.base}.tofu.txt`;
				const shared = `${job.base}.txt`;
				if (bless) {
					const differs = tool === 'tofu' && seen.length > 0 && seen[0] !== text;
					if (tool === job.tools[0]) for (const f of [own, shared]) rmSync(f, { force: true });
					if (text && (differs || !seen.length)) writeFileSync(differs ? own : shared, text + '\n');
				} else {
					const file = tool === 'tofu' && existsSync(own) ? own : shared;
					const want = existsSync(file) ? readFileSync(file, 'utf8').trimEnd() : '';
					if (want !== text) throw new Error(`${tool} printed something else than ${relative(root, file)}:\n${text}`);
				}
				seen.push(text);
			}
			console.log(`ok    ${job.name}`);
		} catch (e) {
			failed++;
			console.log(`FAIL  ${job.name}\n${/** @type {Error} */ (e).message.replace(/^/gm, '      ')}`);
		}
	}
}

// Download the providers once. The plugin cache isn't safe to write from several processes, so
// after this the samples only read it, as a provider mirror.
await Promise.all(
	TOOLS.map(async (tool) => {
		const work = mkdtempSync(join(tmp, 'run-'));
		writeFileSync(join(work, 'main.tf'), requirements(Object.keys(VERSIONS)));
		const r = await run(tool, ['init', '-no-color', '-input=false'], work);
		if (!r.ok) throw new Error(`${tool} init failed. Are both tools on the PATH?\n${r.text}`);
	})
);
delete env.TF_PLUGIN_CACHE_DIR;
env.TF_CLI_CONFIG_FILE = join(tmp, 'mirror.tfrc');
writeFileSync(env.TF_CLI_CONFIG_FILE, `provider_installation {\n  filesystem_mirror {\n    path = "${plugins}"\n  }\n}\n`);

await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, worker));
rmSync(tmp, { recursive: true, force: true });
console.log(`\n${total - failed} of ${total} samples passed`);
process.exit(failed ? 1 : 0);
