import SecretPaths from '#lib/diagrams/SecretPaths.svelte';
import Pipeline from '#lib/diagrams/Pipeline.svelte';

const workflow = (/** @type {string} */ setup, /** @type {string} */ cli, /** @type {string} */ version) => `on:
  pull_request:
  push:
    branches: [main]

permissions:
  id-token: write   # to sign in to AWS
  contents: read

concurrency: infra  # one run at a time

jobs:
  infra:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: ${setup}
        with:
          ${version}
      - uses: aws-actions/configure-aws-credentials@v6
        with:
          role-to-assume: arn:aws:iam::123456789012:role/deploy
          aws-region: ca-central-1
      - run: ${cli} init -input=false -lockfile=readonly
      - run: ${cli} fmt -check -recursive
      - run: ${cli} validate
      - run: ${cli} plan -input=false -out=tfplan
      - if: github.ref == 'refs/heads/main'
        run: ${cli} apply -input=false tfplan`;

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'Secrets & CI',
	eyebrow: 'Passwords out of the state, people out of the loop',
	lede: 'Marking a secret as sensitive only hides it on screen. To keep it out of the state, it has to be ephemeral from end to end.',
	description: 'Keep secrets out of Terraform and OpenTofu state with ephemeral values and write-only arguments, and run plan and apply in GitHub Actions with OIDC.',
	filterHint: 'ephemeral, OIDC, TF_LOG…',
	sections: [
		{
			id: 'secrets', nav: 'Secrets', title: 'Where secrets end up',
			blocks: [
				{ diagrams: [SecretPaths], text: 'sensitive ephemeral write-only state plan logs secret password' },
				{ cards: [
					{ title: 'Create a password nobody sees', note: 'Arguments that end in <code>_wo</code> are write-only: sent to the provider, never saved.', sample: 'secrets/ephemeral' },
					{ title: 'Read a secret, use it, forget it', sample: 'secrets/read' },
					{ title: 'A variable that isn’t saved', sample: 'secrets/ephemeral-variable' },
					{ title: 'sensitive hides, but still saves', sample: 'secrets/sensitive' },
					{ title: 'Ephemeral values in terraform_data', sample: 'secrets/store' }
				] },
				{ callout: { kind: 'warn', title: 'Already in the state?', html: 'Then treat it as leaked: change the secret, and don’t bother cleaning old state versions first. Outputs, <code>random_password</code> and <code>tls_private_key</code> resources all store the real value.' } }
			]
		},
		{
			id: 'ci', nav: 'Pipelines', title: 'Plan on the pull request, apply on main',
			blocks: [
				{ diagrams: [Pipeline], text: 'pull request plan review merge apply pipeline CI' },
				{ cards: [
					{ title: 'GitHub Actions, Terraform', lang: 'yaml', only: 'terraform', code: workflow('hashicorp/setup-terraform@v4', 'terraform', 'terraform_version: 1.17.3') },
					{ title: 'GitHub Actions, OpenTofu', lang: 'yaml', only: 'tofu', code: workflow('opentofu/setup-opentofu@v2', 'tofu', 'tofu_version: 1.13.13') },
					{ title: 'No stored keys: trust GitHub’s tokens', note: 'This role only works from <code>main</code>. Pull requests need a second, read-only one, with <code>repo:acme/mars:pull_request</code>.', sample: 'secrets/oidc', wide: true }
				] },
				{ callout: { kind: 'warn', title: 'A plan runs code', html: 'Providers and <code>external</code> data sources run during <code>plan</code>. Don’t give plans for pull requests from strangers any credentials.' } }
			]
		},
		{
			id: 'automation', nav: 'Automation', title: 'Flags and variables for automation',
			blocks: [
				{ table: { heads: ['Command', 'Why'], rows: [
					['terraform plan -detailed-exitcode', 'Exits with 0 for no changes, 1 for an error, 2 for changes. Run it nightly to catch drift'],
					['terraform show -json tfplan | jq', 'The plan as data, for your own checks'],
					['terraform output -json', 'All outputs as data. Sensitive ones are in there in plain text'],
					['terraform apply -auto-approve', 'Skips the question. A saved plan is safer'],
					['terraform plan -lock-timeout=5m', 'Waits for another run to finish'],
					['terraform apply -parallelism=5', 'Fewer calls at once, when an API is limiting you']
				] } },
				{ table: { heads: ['Environment variable', 'Does'], rows: [
					['TF_VAR_name', 'Sets <code>var.name</code>'],
					['TF_IN_AUTOMATION=1', 'Leaves out the “now run this” hints'],
					['TF_INPUT=0', 'Fails instead of asking'],
					['TF_CLI_ARGS_plan="-lock=false"', 'Adds flags to every <code>plan</code>'],
					['TF_PLUGIN_CACHE_DIR=~/.tfcache', 'Shares downloaded providers between projects. The folder must exist'],
					['TF_DATA_DIR=/tmp/tf', 'Moves <code>.terraform</code> somewhere else'],
					['TF_LOG=DEBUG', 'Shows every API call, secrets included'],
					['TF_LOG_PATH=tf.log', 'Sends that to a file']
				] } }
			]
		},
		{
			id: 'supply', nav: 'Trusting providers', title: 'Trusting what you download',
			intro: 'Providers are programs that run with your cloud credentials.',
			blocks: [
				{ table: { heads: ['Command', 'What it does'], rows: [
					['terraform init -lockfile=readonly', 'Fails if the lock file would change. Use it in CI'],
					['terraform providers', 'Shows which module needs which provider'],
					['terraform providers lock -platform=linux_amd64 -platform=darwin_arm64', 'Adds checksums for your CI and your laptop'],
					['terraform providers mirror ./mirror', 'Downloads them, for networks without internet']
				] } },
				{ callout: { kind: 'info', title: 'December 2026: the HashiCorp CI breach', html: 'HashiCorp found intruders in its build systems on December 5 and says no published release was affected. Its advice is good at any time: commit lock files, and review provider upgrades before taking them. <a href="https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844" target="_blank" rel="noopener">Read the bulletin</a>.' } }
			]
		}
	]
};
