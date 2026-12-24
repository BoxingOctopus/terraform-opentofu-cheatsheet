import Precedence from '#lib/diagrams/Precedence.svelte';
import { TOFU } from './tags.js';

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'The Language',
	eyebrow: 'HCL: types, loops, functions',
	lede: 'There are no statements and no order. You write values, and refer to other values. The results below come from both consoles.',
	description: 'HCL for Terraform and OpenTofu: types, optional attributes, strings, templates, for expressions, dynamic blocks, functions with real results, and variable precedence.',
	filterHint: 'for, merge, cidrsubnet…',
	sections: [
		{
			id: 'types', nav: 'Types', title: 'Types',
			blocks: [
				{ table: { heads: ['Type', 'Looks like', 'Good to know'], rows: [
					['string', '<code>"mars"</code>', 'Double quotes only'],
					['number', '<code>42</code>, <code>1.5</code>', 'One type for whole numbers and fractions'],
					['bool', '<code>true</code>', '<code>"true"</code> converts by itself'],
					['list(string)', '<code>["a", "b"]</code>', 'Ordered. Items share a type'],
					['set(string)', '<code>toset(["a", "b"])</code>', 'No order, no duplicates, no <code>[0]</code>'],
					['map(number)', '<code>{ ada = 41 }</code>', 'Values share a type. Keys come out sorted'],
					['object({ name = string })', '<code>{ name = "ada" }</code>', 'Each attribute has its own type'],
					['tuple([string, number])', '<code>["a", 1]</code>', 'What a literal <code>[ ]</code> is until something converts it'],
					['any', '', 'Accepts one type of anything. Spell the type out if you can'],
					['null', '', 'As an argument: the same as leaving it out']
				] } },
				{ cards: [{ title: 'Objects with optional parts', sample: 'language/object', wide: true }] },
				{ console: 'types', title: 'Converting and reading' }
			]
		},
		{
			id: 'strings', nav: 'Strings', title: 'Strings and templates',
			blocks: [
				{ cards: [
					{ title: 'Multi-line strings', note: '<code>&lt;&lt;-</code> removes the shared indentation. Plain <code>&lt;&lt;</code> keeps it.', sample: 'language/heredoc' },
					{ title: 'Templates in a file', sample: 'language/templatefile' },
					{ title: 'nginx.tftpl', note: 'The <code>~</code> eats the line break after it.', sample: 'language/templatefile/nginx.tftpl', lang: 'text' }
				] },
				{ table: { heads: ['In a string', 'Gives'], rows: [
					['${var.name}', 'The value'],
					['%{ if var.on }yes%{ else }no%{ endif }', 'One or the other'],
					['%{ for x in var.list }${x} %{ endfor }', 'A loop'],
					['$${name}', 'A literal <code>${name}</code>, for shell scripts'],
					['%%{', 'A literal <code>%{</code>']
				] } },
				{ callout: { title: 'Writing JSON or YAML?', html: 'Use <code>jsonencode({ … })</code> or <code>yamlencode({ … })</code>, not a template. They get the quotes and commas right.' } }
			]
		},
		{
			id: 'expressions', nav: 'Loops & conditions', title: 'Loops and conditions',
			blocks: [
				{ cards: [
					{ title: 'for: reshape a collection', note: 'Square brackets make a list, curly ones a map.', sample: 'language/for', wide: true },
					{ title: 'Conditions and defaults', sample: 'language/conditional' },
					{ title: 'try and can', note: 'For data whose shape you don’t control. In your own types, <code>optional()</code> is clearer.', sample: 'language/try' },
					{ title: 'Splat: one attribute from each', sample: 'language/splat' },
					{ title: 'Nested loops', sample: 'language/flatten' },
					{ title: 'dynamic: repeat a nested block', note: 'Inside, the item goes by the block’s name: <code>ingress.key</code>, <code>ingress.value</code>.', sample: 'language/dynamic', wide: true }
				] },
				{ table: { heads: ['Operator', 'Does'], rows: [
					['a ? b : c', 'If a, then b, otherwise c. b and c need compatible types'],
					['&& || !', 'And, or, not. The right side is skipped when the left settles it'],
					['== !=', 'Compares value and type: <code>1 == "1"</code> is false'],
					['+ - * / %', 'Arithmetic. For strings, use <code>"${a}${b}"</code>']
				] } }
			]
		},
		{
			id: 'functions', nav: 'Functions', title: 'Functions',
			intro: 'You can’t write your own in HCL, but providers can ship some: <code>provider::aws::arn_parse(…)</code>. In these examples <code>local.crew</code> is <code>["ada", "lin", "sam"]</code> and <code>local.tags</code> is <code>{ team = "geology", env = "prod" }</code>.',
			blocks: [
				{ console: 'collections', title: 'Collections' },
				{ console: 'strings', title: 'Strings' },
				{ console: 'network', title: 'Networks' },
				{ console: 'encoding', title: 'Encoding and hashes' },
				{ console: 'numbers', title: 'Numbers' },
				{ console: 'files', title: 'Paths and dates' },
				{ table: { heads: ['Also useful', 'Gives'], rows: [
					['file("${path.module}/key.pub")', 'The text of a file'],
					['filebase64sha256("app.zip")', 'A hash that changes with the file, to trigger updates'],
					['fileset(path.module, "sql/*.sql")', 'The files that match, as a set'],
					['timestamp()', 'Now. It changes on every run, so every plan shows a change'],
					['plantimestamp()', 'When the plan was made. Better, but still new each time'],
					['nonsensitive(var.x)', 'Removes the <code>(sensitive value)</code> mask'],
					['templatestring(local.t, { n = 1 })', 'Like <code>templatefile</code>, for text you already have'],
					['cidrcontains("10.0.0.0/8", "10.1.1.1")', `Is the address in the range? ${TOFU}`],
					['urldecode("a%20b")', `The reverse of <code>urlencode</code>. ${TOFU}`],
					['base64gunzip(local.zipped)', `The reverse of <code>base64gzip</code>. ${TOFU}`]
				] } }
			]
		},
		{
			id: 'variables', nav: 'Variables', title: 'Variables',
			blocks: [
				{ diagrams: [Precedence], text: 'precedence order tfvars auto.tfvars environment TF_VAR default command line wins' },
				{ cards: [
					{ title: 'Validation', note: 'The condition may also use other variables and data sources.', sample: 'language/validation', wide: true },
					{ title: 'prod.tfvars', lang: 'hcl', code: 'env  = "production"\ncrew = 6\ntags = {\n  team = "geology"\n}' },
					{ title: 'From the environment', lang: 'shell', code: 'export TF_VAR_env=production\nexport TF_VAR_tags=\'{ team = "geology" }\'\nterraform plan' }
				] },
				{ table: { heads: ['In a variable block', 'Does'], rows: [
					['default', 'Makes it optional. Without one, you’re asked for a value'],
					['nullable = false', 'Passing <code>null</code> gives the default instead'],
					['sensitive = true', 'Hides it from the screen, but not from the state'],
					['ephemeral = true', 'Never saved. See <a href="/secrets">Secrets &amp; CI</a>'],
					['const = true', 'Must be known during <code>init</code>, so it can be used in a module’s <code>source</code>'],
					['deprecated = "Use x"', 'Warns whoever still sets it']
				] } },
				{ table: { heads: ['Built-in value', 'Gives'], rows: [
					['path.module', 'The folder of the current module. Use it for every file you read'],
					['path.root', 'The folder you ran the command in'],
					['terraform.workspace', 'The current workspace. OpenTofu also accepts <code>tofu.workspace</code>'],
					['terraform.applying', 'True during apply. Ephemeral, so only usable in some places']
				] } }
			]
		}
	]
};
