import History from '#lib/diagrams/History.svelte';

const yes = (/** @type {string} */ note = 'Yes') => `<span class="yes">${note}</span>`;
const no = (/** @type {string} */ note = 'No') => `<span class="no">${note}</span>`;

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'Terraform vs OpenTofu',
	eyebrow: 'Terraform 1.17 next to OpenTofu 1.13',
	lede: 'Same language, same providers, same state format, and since 2023 two teams. We ran each of these in both to see what happens.',
	description: 'What Terraform 1.17 has that OpenTofu 1.13 doesn’t, and the other way round: state encryption, actions, provider for_each, query, licensing, and how to switch.',
	filterHint: 'encryption, license, actions…',
	sections: [
		{
			id: 'short', nav: 'In short', title: 'In short',
			blocks: [
				{ diagrams: [History], text: 'history timeline fork license BSL MPL IBM Linux Foundation CNCF 2014 2023 2024 2025 2026' },
				{ table: { prose: true, heads: ['', 'Terraform', 'OpenTofu'], rows: [
					['Command', '<code>terraform</code>', '<code>tofu</code>'],
					['License', 'BUSL 1.1. Free to use, unless you’re selling something that competes with HashiCorp', 'MPL 2.0, open source'],
					['Run by', 'HashiCorp, part of IBM', 'The Linux Foundation, as a CNCF sandbox project'],
					['Default registry', '<code>registry.terraform.io</code>', '<code>registry.opentofu.org</code>, with the same providers under the same names'],
					['Hosted service', 'HCP Terraform', 'Whichever you like: Spacelift, env0, Scalr and others run both']
				] } }
			]
		},
		{
			id: 'features', nav: 'Feature by feature', title: 'Feature by feature',
			blocks: [
				{ table: { prose: true, heads: ['Feature', 'Terraform 1.17', 'OpenTofu 1.13'], rows: [
					['State encryption', no(), yes('Yes, since 1.7')],
					['for_each on providers', no(), yes('Yes, since 1.9')],
					['-exclude', no(), yes('Yes, since 1.9')],
					['Variables in the backend', no(), yes('Yes, since 1.8')],
					['Variables in a module’s source', yes('Yes, if they’re <code>const</code>'), yes('Yes, since 1.8')],
					['Variables in provider versions', yes('Yes, if they’re <code>const</code>'), no()],
					['enabled', no(), yes('Yes, since 1.11')],
					['Variables in prevent_destroy', no(), yes('Yes, since 1.12')],
					['Modules and providers from OCI registries', no(), yes('Yes, since 1.10')],
					['.tofu files', 'Ignored', yes('Yes, since 1.8')],
					['Built-in linting', no(), 'Experimental: <code>-lint</code>'],
					['Actions', yes('Yes, since 1.14'), no()],
					['query and list blocks', yes('Yes, since 1.14'), no()],
					['import blocks in child modules', yes('Yes, since 1.16'), no('Only in the root')],
					['Types on outputs', yes('Yes, since 1.15'), no()],
					['store in terraform_data', yes('Yes, since 1.16'), no()],
					['-minimal-refresh', yes('Yes, since 1.17'), no()],
					['Stacks', 'With HCP Terraform', no()],
					['Policies', '<code>-policies</code>, since 1.17', 'With other tools, such as OPA'],
					['Ephemeral values and write-only arguments', yes(), yes('Yes, since 1.11')],
					['S3 locking without DynamoDB', yes(), yes('Yes, since 1.10')],
					['Tests and mocks', yes(), yes()],
					['moved, import and removed blocks', yes(), yes()]
				] } }
			]
		},
		{
			id: 'tofu', nav: 'Only in OpenTofu', title: 'Only in OpenTofu',
			intro: 'Also see <a href="/state#encryption">state encryption</a>, <a href="/resources#many">enabled</a> and <a href="/resources#providers">for_each on providers</a>.',
			blocks: [
				{ cards: [
					{ title: 'A variable in the backend', note: 'Pass the same value to <code>init</code>, <code>plan</code> and <code>apply</code>.', sample: 'differences/backend-var', quiet: true },
					{ title: 'Protect only production', sample: 'differences/prevent-destroy-var', quiet: true },
					{ title: 'Say which versions you support', note: 'Terraform stops at this block. For a module that supports both, put it in a <code>.tofu</code> file.', sample: 'differences/language-block' },
					{ title: 'Skip one thing', lang: 'shell', only: 'tofu', code: 'tofu apply -exclude=aws_db_instance.logbook\ntofu apply -exclude-file=not-today.txt' },
					{ title: 'Three more functions', sample: 'differences/functions' }
				] }
			]
		},
		{
			id: 'terraform', nav: 'Only in Terraform', title: 'Only in Terraform',
			intro: 'Also see <a href="/resources#scripts">actions</a> and <a href="/state#refactor">query</a>.',
			blocks: [
				{ cards: [
					{ title: 'A variable for a provider’s version', sample: 'differences/provider-version' },
					{ title: 'Import inside a module', sample: 'differences/import-in-module/landing/main.tf' },
					{ title: 'A few flags', lang: 'shell', only: 'terraform', code: "terraform graph -format=mermaid\nterraform console -scope='module.base'\nterraform test -junit-xml=report.xml" }
				] }
			]
		},
		{
			id: 'switch', nav: 'Switching', title: 'Switching',
			intro: 'Going from Terraform to OpenTofu is mostly one command. Do it in one go for everyone who shares a state.',
			blocks: [
				{ cards: [
					{ title: 'From Terraform to OpenTofu', lang: 'shell', only: 'tofu', wide: true, code: 'terraform plan                          # start from “No changes”\nterraform state pull > before.tfstate   # and with a backup\ntofu init                               # same providers, new registry\ntofu plan                               # should also say “No changes”\ntofu apply                              # records the new registry in the state' }
				] },
				{ callout: { title: 'Can I go back?', html: 'Yes. In our test, Terraform read the state OpenTofu had written and planned no changes. It stops working once you use something only OpenTofu has, and an encrypted state has to be decrypted first.' } },
				{ callout: { kind: 'warn', title: 'Commit the lock file again', html: 'It lists providers by registry address, so <code>tofu init</code> rewrites it. A team that mixes the two tools in one folder will keep changing it back and forth.' } }
			]
		},
		{
			id: 'both', nav: 'Supporting both', title: 'Writing for both',
			intro: 'Stick to what they share, and put the rest in <code>.tofu</code> files. OpenTofu reads <code>main.tofu</code> and skips <code>main.tf</code>. Terraform only sees <code>main.tf</code>.',
			blocks: [
				{ cards: [
					{ title: 'main.tf', note: 'What Terraform reads.', sample: 'differences/dot-tofu/main.tf' },
					{ title: 'main.tofu', note: 'What OpenTofu reads instead.', sample: 'differences/dot-tofu/main.tofu' }
				] },
				{ callout: { html: '<code>required_version</code> is checked against the version of whichever tool is running. <code>>= 1.10</code> means Terraform 1.10 to one and OpenTofu 1.10 to the other, and those are different programs.' } }
			]
		}
	]
};
