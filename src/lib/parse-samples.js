// Cuts the snippets shown on the site out of the files in /samples.

/** @typedef {{ code: string, output: string, outputTofu?: string, kind: 'plan' | 'output' | 'error' | 'test' | '', only?: 'terraform' | 'tofu' }} Sample */

/** What sits between "# show" and "# end", or the whole file. @param {string} source */
export function shown(source) {
	const lines = source.split('\n');
	const from = lines.findIndex((l) => l.trim() === '# show') + 1;
	const to = lines.findIndex((l) => l.trim() === '# end');
	return (from ? lines.slice(from, to < 0 ? undefined : to) : lines).join('\n').trim();
}

/** How a sample is checked, from the first line of its main.tf. @param {string} main */
export function header(main) {
	const m = /^# check: (\w+)(?:, (terraform|tofu) only)?\n/.exec(main);
	return { mode: m?.[1] ?? '', only: /** @type {'terraform' | 'tofu' | undefined} */ (m?.[2]) };
}

/** Puts a value the console printed over several lines on one. @param {string} text */
export function squash(text) {
	if (!text.includes('\n')) return text;
	return text
		.split('\n')
		.map((l) => l.trim())
		.reduce((out, l) => {
			const closes = /^[\])}]/.test(l);
			if (/[[(]$/.test(out)) return out + l;
			if (/\{$/.test(out)) return closes ? out + l : `${out} ${l}`;
			if (closes) return out.replace(/,$/, '') + (l.startsWith('}') ? ' ' : '') + l;
			return out.replace(/,?$/, ', ') + l;
		});
}

/**
 * Line numbers in an error count from the top of the file; make them count from the top of the
 * shown part instead. @param {string} text @param {string} source
 */
export function relineError(text, source) {
	const skip = source.split('\n').findIndex((l) => l.trim() === '# show') + 1;
	const less = (/** @type {string} */ n) => String(Number(n) - skip).padStart(n.length);
	return text
		.replace(/(?<=main\.tf line )\d+/g, (n) => less(n).trim())
		.replace(/(?<=main\.tf:)\d+/g, (n) => less(n).trim())
		.replace(/^( +)(\d+)(?=: )/gm, (_, pad, n) => pad + less(n));
}

/** Pairs of expression and value. @param {string} expected @returns {string[][]} */
export function parseConsole(expected) {
	const lines = expected.trimEnd().split('\n');
	return Array.from({ length: lines.length / 2 }, (_, i) => [lines[2 * i], lines[2 * i + 1]]);
}
