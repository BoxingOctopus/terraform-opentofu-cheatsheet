import ModuleFlow from '#lib/diagrams/ModuleFlow.svelte';
import { TOFU } from './tags.js';

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'Modules',
	eyebrow: 'Folders you can call',
	lede: 'A module is any folder with <code>.tf</code> files. Variables go in, outputs come out, and nothing else crosses the border.',
	description: 'Writing and calling Terraform and OpenTofu modules: inputs and outputs, sources, versions, for_each on modules, passing providers, and publishing.',
	filterHint: 'source, git, providers…',
	sections: [
		{
			id: 'write', nav: 'Write & call', title: 'Write one, call it twice',
			blocks: [
				{ diagrams: [ModuleFlow], text: 'root module child variables inputs outputs module call' },
				{ cards: [
					{ title: 'The call', sample: 'modules/call', wide: true },
					{ title: 'modules/base/variables.tf', sample: 'modules/call/modules/base/variables.tf' },
					{ title: 'modules/base/main.tf', sample: 'modules/call/modules/base/main.tf' },
					{ title: 'modules/base/outputs.tf', sample: 'modules/call/modules/base/outputs.tf' }
				] }
			]
		},
		{
			id: 'sources', nav: 'Sources', title: 'Where modules come from',
			blocks: [
				{ table: { heads: ['source', 'Where that is', 'How to pin it'], rows: [
					['"./modules/base"', 'A folder in this repo. Must start with <code>./</code> or <code>../</code>', 'It moves with your code'],
					['"terraform-aws-modules/vpc/aws"', 'The public registry', '<code>version = "~> 6.0"</code>'],
					['"app.terraform.io/acme/vpc/aws"', 'A private registry', '<code>version = "~> 2.1"</code>'],
					['"git::https://github.com/acme/infra.git//modules/vpc?ref=v2.1.0"', 'A folder in a Git repo. The double slash marks where the folder starts', '<code>ref</code>: a tag or a commit'],
					['"s3::https://s3.amazonaws.com/acme/vpc.zip"', 'An archive in a bucket', 'Put the version in the name'],
					['"oci://ghcr.io/acme/vpc?tag=2.1.0"', `A container registry. ${TOFU}`, '<code>tag</code> or <code>digest</code>']
				] } },
				{ cards: [
					{ title: 'A variable in the source', note: 'Terraform insists on <code>const = true</code>. OpenTofu accepts it, and works without it too.', sample: 'modules/const-source' },
					{ title: 'After changing a source', lang: 'shell', code: 'terraform init            # new modules\nterraform init -upgrade   # newer versions of the same' }
				] },
				{ callout: { kind: 'warn', html: 'The lock file only covers providers. A Git tag can be moved, so for modules you don’t control, pin <code>ref</code> to a full commit.' } }
			]
		},
		{
			id: 'providers', nav: 'Providers', title: 'Providers in modules',
			intro: 'Configure providers in the root, never in a module you share. A module gets the default ones by itself, but has to be handed the aliased ones.',
			blocks: [
				{ cards: [
					{ title: 'Hand over both', sample: 'modules/aliases' },
					{ title: 'modules/bucket/main.tf', sample: 'modules/aliases/modules/bucket/main.tf' }
				] }
			]
		},
		{
			id: 'design', nav: 'Good habits', title: 'Good habits',
			blocks: [
				{ table: { prose: true, heads: ['Do', 'Because'], rows: [
					['Wrap a decision, not a resource', 'A module around one bucket with thirty variables is just the bucket, with more steps'],
					['Give every variable a type and a description', 'They become the documentation'],
					['Take IDs, not names to look up', 'The caller may be creating that thing in the same run'],
					['Use >= for provider versions', 'Let the root decide. Two modules that each want an exact version can’t be combined'],
					['Add moved blocks when you rename', 'Otherwise everyone who upgrades gets a rebuild'],
					['Keep nesting to one level', 'Compose modules in the root by passing outputs around']
				] } },
				{ cards: [
					{ title: 'Retire a variable gently', sample: 'modules/deprecated' },
					{ title: 'What a published module looks like', note: 'For a public registry, name the repo <code>terraform-&lt;provider&gt;-&lt;name&gt;</code> and tag releases like <code>v1.2.0</code>.', lang: 'text', code: 'terraform-aws-base/\n├── README.md\n├── main.tf\n├── variables.tf\n├── outputs.tf\n├── versions.tf      required_providers\n├── modules/         smaller parts, usable alone\n├── examples/\n│   └── complete/\n└── tests/\n    └── base.tftest.hcl' }
				] }
			]
		}
	]
};
