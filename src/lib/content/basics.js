import CoreLoop from '#lib/diagrams/CoreLoop.svelte';
import BlockAnatomy from '#lib/diagrams/BlockAnatomy.svelte';
import { TF, TOFU } from './tags.js';

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'The Terraform & OpenTofu Cheat Sheet',
	eyebrow: 'Tested with Terraform 1.17 and OpenTofu 1.13',
	lede: 'Describe the world you want, read the plan, apply it. One sheet for both tools: pick yours below and every command follows.',
	description: 'A cheat sheet for Terraform 1.17 and OpenTofu 1.13: commands, blocks, plans, HCL, state, modules, tests and CI, with every sample run in both tools.',
	filterHint: 'plan, provider, .tfvars…',
	sections: [
		{
			id: 'what-and-why', nav: 'What & why', title: 'What are they, and why use them?',
			blocks: [
				{ about: {
					what: 'Terraform and OpenTofu turn infrastructure into text files. You describe the servers, networks and databases you want, the tool shows what it would change, and then it makes the changes. OpenTofu is the open-source fork, started in 2023 when Terraform’s licence got stricter. They still share <a href="/differences">most of the language</a>.',
					why: [
						'<strong>You see it before it happens.</strong> The plan lists everything that would be added, changed or destroyed.',
						'<strong>You can do it again.</strong> The same files build staging, production and the replacement for whatever just burned down.',
						'<strong>Changes leave a trail.</strong> Infrastructure goes through pull requests, like the rest of your code.',
						'<strong>One language, many clouds.</strong> AWS, Azure, Google Cloud, Cloudflare, GitHub and thousands of other services have providers.'
					],
					not: [
						'<strong>You’re setting up what’s inside a server.</strong> Packages and config files are a job for Ansible, or for a container image.',
						'<strong>It’s one small thing, once.</strong> Clicking through the console is quicker. Just don’t let it become twenty things.',
						'<strong>Nobody will look after the state.</strong> It’s the tool’s memory and it can hold secrets, so it needs <a href="/state">a safe, shared home</a>.',
						'<strong>You only deploy apps to a cluster.</strong> <a href="https://pods.cheatsheets.boxingoctopus.io">Kubernetes</a> manifests, or Helm, fit that better.'
					]
				} }
			]
		},
		{
			id: 'loop', nav: 'Everyday commands', title: 'Everyday commands',
			blocks: [
				{ diagrams: [CoreLoop], text: 'write init plan apply destroy state provider cloud loop' },
				{ table: { heads: ['Command', 'What it does'], rows: [
					['terraform init', 'Downloads providers and modules, connects the backend. Run it first, and after changing any of those'],
					['terraform fmt -recursive', 'Formats every file. Add <code>-check</code> in CI'],
					['terraform validate', 'Catches typos and wrong types without touching the cloud'],
					['terraform plan', 'Shows what would change. Changes nothing'],
					['terraform plan -out=tfplan', 'Saves the plan, so apply does exactly that'],
					['terraform apply tfplan', 'Applies a saved plan, without asking'],
					['terraform apply', 'Plans, asks, then does it'],
					['terraform destroy', 'Deletes everything in the state'],
					['terraform output -raw db_host', 'One output, without quotes, ready for a script'],
					['terraform console', 'A prompt for trying expressions against your state'],
					['terraform show', 'The state in readable form. <code>show tfplan</code> does the same for a plan'],
					['terraform init -upgrade', 'Moves to the newest versions your constraints allow']
				] } },
				{ table: { heads: ['Planning flag', 'What it does'], rows: [
					['-var="crew=6"', 'Sets a variable'],
					['-var-file=prod.tfvars', 'Sets many'],
					['-target=aws_s3_bucket.soil', 'Only this and what it needs. For emergencies, not for every day'],
					['-exclude=aws_s3_bucket.soil', `Everything except this and what depends on it. ${TOFU}`],
					['-replace=aws_instance.rover', 'Destroys and recreates one resource'],
					['-refresh-only', 'Only shows drift: what changed outside your code'],
					['-refresh=false', 'Skips checking the real world. Faster, and riskier'],
					['-minimal-refresh', `Only refreshes what’s about to change. ${TF}`],
					['-destroy', 'Previews a destroy']
				] } }
			]
		},
		{
			id: 'start', nav: 'First project', title: 'First project',
			blocks: [
				{ cards: [
					{ title: 'A complete configuration', note: 'Save it as <code>main.tf</code> in an empty folder. It needs no cloud account.', sample: 'basics/first' },
					{ title: 'Run it', lang: 'shell', code: 'terraform init\nterraform plan\nterraform apply\nterraform destroy   # when you’re done' },
					{ title: 'Install Terraform', lang: 'shell', only: 'terraform', code: 'brew install hashicorp/tap/terraform   # macOS, Linux\nwinget install Hashicorp.Terraform     # Windows' },
					{ title: 'Install OpenTofu', lang: 'shell', only: 'tofu', code: 'brew install opentofu                  # macOS, Linux\nwinget install OpenTofu.Tofu           # Windows' }
				] },
				{ callout: { title: 'Several versions at once', html: '<a href="https://github.com/tofuutils/tenv" target="_blank" rel="noopener">tenv</a> installs and switches versions of both tools, and reads <code>required_version</code> to pick the right one.' } },
				{ table: { heads: ['File', 'What it’s for', 'Commit it?'], rows: [
					['main.tf', 'Any <code>.tf</code> file works. Everything in the folder is read as one', 'Yes'],
					['variables.tf, outputs.tf', 'Where people expect to find those', 'Yes'],
					['terraform.tfvars', 'Values for your variables, loaded automatically. So is <code>*.auto.tfvars</code>', 'Only without secrets'],
					['.terraform.lock.hcl', 'The exact provider versions and their checksums', 'Yes'],
					['tests/*.tftest.hcl', 'Tests. See <a href="/testing">Tests &amp; Checks</a>', 'Yes'],
					['*.tofu', `Read instead of the <code>.tf</code> file with the same name. ${TOFU}`, 'Yes'],
					['.terraform/', 'Downloaded providers and modules', 'No'],
					['terraform.tfstate', 'Your state, secrets included. See <a href="/state">State</a>', 'Never']
				] } }
			]
		},
		{
			id: 'blocks', nav: 'Blocks', title: 'Blocks',
			blocks: [
				{ diagrams: [BlockAnatomy], text: 'block type labels argument nested block expression reference anatomy' },
				{ cards: [
					{ title: 'terraform: versions', note: 'Both tools call it <code>terraform</code>.', sample: 'basics/terraform-block' },
					{ title: 'provider: who to talk to', sample: 'basics/provider' },
					{ title: 'resource: something to manage', sample: 'basics/resource' },
					{ title: 'data: something to look up', sample: 'basics/data' },
					{ title: 'variable: input', sample: 'basics/variable' },
					{ title: 'locals and output', sample: 'basics/locals' }
				] },
				{ table: { heads: ['Block', 'What it’s for'], rows: [
					['module', 'Calls another folder of configuration. See <a href="/modules">Modules</a>'],
					['moved, import, removed', 'Changes the state without changing the real thing. See <a href="/state">State</a>'],
					['check', 'Warns when something looks wrong. See <a href="/testing">Tests &amp; Checks</a>'],
					['ephemeral', 'A value that’s never saved. See <a href="/secrets">Secrets &amp; CI</a>'],
					['action', `Runs something a provider can do, such as calling a Lambda. ${TF}`],
					['list', `Searches the cloud for things to import. ${TF}`],
					['language', `Says which OpenTofu versions a module supports. ${TOFU}`]
				] } }
			]
		},
		{
			id: 'plan', nav: 'Reading a plan', title: 'Reading a plan',
			intro: 'Read the last line first, then look for anything marked <code>-</code>.',
			blocks: [
				{ cards: [{ title: 'Four changes, four symbols', note: 'The project already existed, with a glass dome, an airlock and a tent.', sample: 'basics/plan', wide: true }] },
				{ table: { heads: ['Symbol', 'Means', 'Worry?'], rows: [
					['+', 'Create', 'No'],
					['~', 'Update in place', 'Rarely'],
					['-/+', 'Destroy, then create. Look for the line that says <code># forces replacement</code>', 'Yes. Data and addresses go with it'],
					['+/-', 'Create, then destroy, because of <code>create_before_destroy</code>', 'A little'],
					['-', 'Destroy', 'Yes'],
					['<=', 'A data source that can only be read during apply', 'No'],
					['(known after apply)', 'The provider decides this value when it creates the thing', 'No']
				] } }
			]
		},
		{
			id: 'versions', nav: 'Versions', title: 'Version constraints',
			blocks: [
				{ table: { heads: ['Constraint', 'Accepts'], rows: [
					['~> 6.0', '6.0 and up, below 7.0. The usual choice for providers'],
					['~> 6.75.0', '6.75.0 and up, below 6.76.0'],
					['>= 1.10', 'That or newer. The usual choice inside modules'],
					['>= 1.10, < 2.0', 'A range'],
					['6.75.0', 'Exactly that'],
					['!= 6.74.0', 'Anything but the broken one']
				] } },
				{ callout: { html: 'Constraints say what’s allowed. The lock file says what you get, until someone runs <code>terraform init -upgrade</code>.' } }
			]
		}
	]
};
