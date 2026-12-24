// Small syntax highlighter for the languages on this site: HCL, shell commands and YAML.
// Returns HTML: the input is escaped, then wrapped in <span class="hl-…"> tokens.

/** @param {string} s */
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** @param {string} code @param {RegExp} pattern @param {(groups: Record<string, string>) => string} pick */
function paint(code, pattern, pick) {
	let out = '';
	let at = 0;
	for (const m of code.matchAll(pattern)) {
		const cls = pick(/** @type {Record<string, string>} */ (m.groups));
		out += esc(code.slice(at, m.index)) + (cls ? `<span class="hl-${cls}">${esc(m[0])}</span>` : esc(m[0]));
		at = m.index + m[0].length;
	}
	return out + esc(code.slice(at));
}

const HCL = new RegExp(
	[
		String.raw`(?<com>#[^\n]*|\/\/[^\n]*)`,
		// Interpolations are highlighted as part of the text around them.
		String.raw`(?<str>"(?:\\.|\$\{(?:[^{}"]|"[^"]*"|\{[^{}]*\})*\}|[^"\\\n])*"|<<-?(?<tag>\w+)\n[\s\S]*?\n\s*\k<tag>\b)`,
		String.raw`(?<block>(?<=^[ \t]*)[a-z_]+(?=(?:[ \t]+"[^"\n]*")*[ \t]*\{))`,
		String.raw`(?<key>(?<=^[ \t]*|[{,(][ \t]*)[\w-]+(?=[ \t]*=(?![=>])))`,
		String.raw`(?<fn>\b[a-z_][\w]*(?=\())`,
		String.raw`(?<kw>\b(?:for|in|if|null)\b(?!-))`,
		String.raw`(?<num>\b(?:\d+(?:\.\d+)?|true|false)\b)`,
		String.raw`(?<ref>\b(?:var|local|module|data|each|count|self|path|terraform|ephemeral)(?=\.[a-z]))`
	].join('|'),
	'gm'
);

/** @param {string} code */
export const highlightHcl = (code) =>
	paint(code, HCL, (g) => (g.com ? 'com' : g.str ? 'str' : g.block ? 'kw' : g.key ? 'key' : g.fn ? 'fn' : g.kw ? 'kw' : g.num ? 'num' : 'ref'));

const SHELL = /(?<com>(?<=^|\s)#[^\n]*)|(?<str>"[^"\n]*"|'[^'\n]*')|(?<flag>(?<=\s)--?[a-zA-Z][\w-]*)|(?<env>\b[A-Z][A-Z0-9_]+(?==))|(?<cmd>(?<=^|\n|&& |\| |^(?:\w+=\S+ )+)[a-z][\w-]*)/gm;

/** @param {string} code */
export const highlightShell = (code) => paint(code, SHELL, (g) => (g.com ? 'com' : g.str ? 'str' : g.flag ? 'ref' : g.env ? 'fn' : 'kw'));

const YAML = /(?<com>(?<=^|\s)#[^\n]*)|(?<key>(?<=^[ \t]*(?:- )?)[\w.-]+(?=:))|(?<str>"[^"\n]*"|'[^'\n]*')|(?<ref>\$\{\{[^}]*\}\})|(?<num>\b(?:true|false|\d+(?:\.\d+)*)\b)/gm;

/** @param {string} code */
export const highlightYaml = (code) => paint(code, YAML, (g) => (g.com ? 'com' : g.key ? 'key' : g.str ? 'str' : g.ref ? 'ref' : 'num'));

/** Colours a plan by what each line does. @param {string} text */
export const highlightPlan = (text) =>
	text
		.split('\n')
		.map((line) => {
			const cls = /^\s*# /.test(line)
				? 'head'
				: /^\s*(-\/\+|\+\/-)/.test(line)
					? 'swap'
					: /^\s*\+ /.test(line)
						? 'add'
						: /^\s*- /.test(line)
							? 'del'
							: /^\s*~ /.test(line)
								? 'mod'
								: /^(Plan:|No changes|Changes to Outputs|Success!|Warning:)/.test(line)
									? 'sum'
									: '';
			return cls ? `<span class="pl-${cls}">${esc(line)}</span>` : esc(line);
		})
		.join('\n');

/** @param {string} code @param {'hcl' | 'shell' | 'yaml' | 'text'} [lang] */
export function highlight(code, lang = 'hcl') {
	return lang === 'hcl' ? highlightHcl(code) : lang === 'shell' ? highlightShell(code) : lang === 'yaml' ? highlightYaml(code) : esc(code);
}
