const fix = (/** @type {string} */ name, /** @type {string} */ title, /** @type {string} */ why) => ({ title, why, bad: `gotchas/${name}`, good: `gotchas/${name}-fix` });

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'Errors & Fixes',
	eyebrow: 'What it says, what it means',
	lede: 'Each of these is a real error from a real run, next to the version that works. Paste part of yours into the filter.',
	description: 'Common Terraform and OpenTofu errors with their fixes: invalid for_each argument, cycles, duplicate object key, prevent_destroy, state locks and lock file checksums.',
	filterHint: 'cycle, lock, checksum…',
	sections: [
		{
			id: 'keys', nav: 'count & for_each', title: 'count and for_each',
			blocks: [
				{ pairs: [
					fix('unknown-keys', 'Keys that aren’t known yet', 'It has to know how many there will be while planning. Use names you choose as keys, and put the generated part in the value.'),
					fix('list-for-each', 'A list where a set should be', 'Lists can have duplicates, and <code>for_each</code> needs unique keys.'),
					fix('empty-count', 'Reaching for something that isn’t there', 'With <code>count = 0</code>, there’s no <code>[0]</code>. <code>one()</code> gives you null instead.'),
					fix('index-shift', 'Remove the first, and the rest get rebuilt', 'No error here, only a painful plan. Items made with <code>count</code> are known by position, so everyone after the gap moves up one.')
				] }
			]
		},
		{
			id: 'config', nav: 'Configuration', title: 'Configuration',
			blocks: [
				{ pairs: [
					fix('cycle', 'Each waits for the other', 'Move the connection into a third resource. For security groups that refer to each other, that’s <code>aws_vpc_security_group_ingress_rule</code>.'),
					fix('duplicate-key', 'Two items, one key', 'Add <code>...</code> to collect them in a list, or make the key more specific.'),
					fix('sensitive-output', 'A secret in an output', 'Print it with <code>terraform output -raw token</code> when you need it.'),
					fix('prevent-destroy', 'Protected, and about to be replaced', 'Something you changed can’t be updated in place. The plan without <code>prevent_destroy</code> shows which argument.')
				] }
			]
		},
		{
			id: 'messages', nav: 'Everything else', title: 'Everything else',
			blocks: [
				{ table: { heads: ['It says', 'Do this'], rows: [
					['Error acquiring the state lock', 'Someone else is running it: the message says who. If that was a crash, <code>terraform force-unlock ID</code>'],
					['Backend configuration changed', '<code>terraform init -migrate-state</code> to bring the state along, <code>-reconfigure</code> to leave it'],
					['the cached package for … does not match any of the checksums recorded in the dependency lock file', 'The lock file was made on another platform. Run <code>terraform providers lock</code> with a <code>-platform</code> for each one you use'],
					['Failed to query available provider packages', 'Often a missing <code>required_providers</code> in a module: without it, <code>hashicorp/</code> is assumed'],
					['Provider produced inconsistent result after apply', 'A bug in the provider. Applying again often works. Look for a newer version'],
					['Provider produced inconsistent final plan', 'Also the provider’s fault, often from a value that was unknown while planning'],
					['Saved plan is stale', 'The state changed since that plan. Make a new one'],
					['Unsupported argument', 'A typo, a nested block written with <code>=</code>, or an argument from another provider version'],
					['Reference to undeclared resource', 'A typo, or a missing <code>data.</code>, <code>var.</code> or <code>module.</code> in front'],
					['Resource already exists', 'It was made outside this state. Use an <code>import</code> block, or pick another name'],
					['No valid credential sources found', 'AWS doesn’t know who you are. Try <code>aws sts get-caller-identity</code>'],
					['Unsupported state file format', 'An encrypted state without the right settings, or a state from a much newer version'],
					['Unsupported Terraform Core version', 'Your version doesn’t match <code>required_version</code>']
				] } },
				{ callout: { title: 'When nothing makes sense', html: 'Run <code>TF_LOG=DEBUG terraform plan 2&gt; debug.log</code> and search for the API response. It contains secrets, so don’t paste it anywhere public.' } }
			]
		},
		{
			id: 'new', nav: 'What’s new', title: 'What’s new',
			blocks: [
				{ table: { heads: ['Terraform', 'Brought'], rows: [
					['1.17, October 2026', `<code>const</code> variables in provider versions, <code>-minimal-refresh</code>, policies.`],
					['1.16, August 2026', 'Imports in child modules, <code>destroy = false</code> in <code>lifecycle</code>, <code>store</code> in <code>terraform_data</code>, Mermaid graphs'],
					['1.15, April 2026', '<code>const</code> variables in module sources, <code>deprecated</code>, <code>convert()</code>, types on outputs'],
					['1.14, November 2025', 'Actions, <code>terraform query</code>']
				], prose: true } },
				{ table: { heads: ['OpenTofu', 'Brought'], rows: [
					['1.13, September 2026', `<code>convert()</code>, the <code>assume…</code> functions, Windows on ARM. Experimental: <code>-lint</code> and symbol libraries.`],
					['1.12, May 2026', '<code>destroy = false</code>, variables in <code>prevent_destroy</code>, the <code>language</code> block, <code>const</code>'],
					['1.11, December 2025', 'Ephemeral values, <code>enabled</code>'],
					['1.10, June 2025', 'OCI registries, S3 locking without DynamoDB, <code>deprecated</code>']
				], prose: true } }
			]
		}
	]
};
