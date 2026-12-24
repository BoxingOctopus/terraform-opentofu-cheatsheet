import ThreeWay from '#lib/diagrams/ThreeWay.svelte';
import Addresses from '#lib/diagrams/Addresses.svelte';
import { TF, TOFU } from './tags.js';

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'State',
	eyebrow: 'The map between your code and the real thing',
	lede: 'State is a JSON file that says which real bucket <code>aws_s3_bucket.soil</code> is. Share it, lock it, back it up, and never edit it by hand.',
	description: 'Terraform and OpenTofu state: S3, GCS and Azure backends, locking, OpenTofu state encryption, moved, import and removed blocks, drift and workspaces.',
	filterHint: 'backend, import, drift…',
	sections: [
		{
			id: 'what', nav: 'How it works', title: 'How it works',
			blocks: [{ diagrams: [ThreeWay], text: 'config state real world plan refresh apply drift compare' }]
		},
		{
			id: 'backends', nav: 'Backends', title: 'Backends',
			intro: 'Where the state lives. Without one, it’s a file next to your code, which is fine until there are two of you.',
			blocks: [
				{ cards: [
					{ title: 'Amazon S3', note: 'Turn on versioning for the bucket. That’s your backup.', sample: 'state/s3' },
					{ title: 'Google Cloud Storage', sample: 'state/gcs' },
					{ title: 'Azure Blob Storage', sample: 'state/azurerm' },
					{ title: 'Fill in the rest at init', note: 'The usual way to share one configuration between environments.', lang: 'shell', code: '# main.tf only says: backend "s3" {}\nterraform init \\\n  -backend-config=env/prod.s3.tfbackend \\\n  -reconfigure' }
				] },
				{ table: { heads: ['After changing the backend', 'What it does'], rows: [
					['terraform init -migrate-state', 'Copies the state to the new place'],
					['terraform init -reconfigure', 'Forgets the old place and copies nothing']
				] } },
				{ callout: { title: 'Still locking with DynamoDB?', html: '<code>dynamodb_table</code> is the old way. Set <code>use_lockfile = true</code> next to it, roll that out to everyone, then remove the table.' } }
			]
		},
		{
			id: 'encryption', nav: 'Encryption', title: 'Encryption in OpenTofu',
			intro: 'OpenTofu can encrypt state and plan files before they leave your machine. With Terraform, you rely on the storage to do it.',
			blocks: [
				{ cards: [
					{ title: 'With a passphrase', sample: 'state/encryption' },
					{ title: 'With AWS KMS, on an existing project', note: 'The fallback lets it read the old, unencrypted state once. There are also providers for Google Cloud KMS, Azure Key Vault and OpenBao.', sample: 'state/encryption-kms' }
				] },
				{ callout: { kind: 'warn', title: 'Lose the key, lose the state', html: 'There’s no way back in without it, and Terraform can’t read an encrypted state at all. Back up the key first.' } }
			]
		},
		{
			id: 'refactor', nav: 'Move, import, remove', title: 'Move, import, remove',
			intro: 'These blocks show up in the plan, so they can be reviewed. Delete them once every environment has applied them.',
			blocks: [
				{ diagrams: [Addresses], text: 'moved import removed address state real object unchanged' },
				{ cards: [
					{ title: 'moved: rename without rebuilding', sample: 'state/moved' },
					{ title: 'removed: forget, don’t destroy', sample: 'state/removed' },
					{ title: 'import: adopt what exists', sample: 'state/import' },
					{ title: 'Import several', sample: 'state/import-each' },
					{ title: 'Let it write the resource blocks', note: 'With only <code>import</code> blocks in place. Tidy up what it writes: it includes every default.', lang: 'shell', code: 'terraform plan -generate-config-out=generated.tf' },
					{ title: 'Find things to import', note: 'In <code>rovers.tfquery.hcl</code>. Run it with <code>terraform query</code>, and add <code>-generate-config-out=found.tf</code> to get the blocks.', sample: 'state/query/rovers.tfquery.hcl' }
				] }
			]
		},
		{
			id: 'commands', nav: 'Commands', title: 'State commands',
			blocks: [
				{ table: { heads: ['Command', 'What it does'], rows: [
					['terraform state list', 'Every address in the state'],
					["terraform state show 'aws_iam_user.crew[\"ada\"]'", 'Everything it knows about one'],
					['terraform state pull > backup.tfstate', 'Downloads a copy. Do this before any of the next ones'],
					['terraform state mv a.b a.c', 'Like <code>moved</code>, at once and without a review'],
					['terraform state rm a.b', 'Like <code>removed</code>, at once and without a review'],
					['terraform state push backup.tfstate', 'Overwrites the state. For disasters'],
					['terraform state replace-provider OLD NEW', 'When a provider changes its address'],
					['terraform force-unlock LOCK_ID', 'Releases a lock a crash left behind. Make sure nobody is applying'],
					['terraform apply -refresh-only', 'Accepts changes made outside your code into the state'],
					['terraform query', `Searches the cloud with your <code>.tfquery.hcl</code> files. ${TF}`]
				] } },
				{ callout: { title: 'Someone clicked around in the console', html: 'Run <code>terraform plan</code>. To undo their change, apply. To keep it, copy it into your code until the plan is empty.' } }
			]
		},
		{
			id: 'split', nav: 'Splitting it up', title: 'Splitting it up',
			intro: 'One big state is slow, and one mistake can reach everything. Split by how often things change and who owns them.',
			blocks: [
				{ cards: [
					{ title: 'A folder per environment', note: 'Different backends, different credentials, no way to mix them up.', lang: 'text', code: 'infra/\n├── modules/\n│   └── base/\n├── dev/\n│   ├── backend.tf\n│   └── main.tf      calls ../modules/base\n└── prod/\n    ├── backend.tf\n    └── main.tf      calls ../modules/base' },
					{ title: 'Read another state’s outputs', note: 'Anyone who can do this can read that whole state. A data source or a parameter store shares less.', sample: 'state/remote-state' }
				] },
				{ table: { heads: ['Workspaces', 'Several states for one folder'], rows: [
					['terraform workspace new pr-42', 'Creates one and switches to it'],
					['terraform workspace select -or-create pr-42', 'The same, but fine if it exists. Good for CI'],
					['terraform workspace list', 'All of them, with a <code>*</code> at the current one'],
					['terraform workspace delete pr-42', 'Destroy what’s in it first'],
					['TF_WORKSPACE=pr-42', 'Picks one for a single command, as an environment variable']
				] } },
				{ callout: { html: 'Workspaces are good for short-lived copies. For dev and prod, use folders: it’s too easy to forget which workspace you’re in.' } }
			]
		}
	]
};
