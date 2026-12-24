import CheckTimeline from '#lib/diagrams/CheckTimeline.svelte';
import { TF, TOFU } from './tags.js';

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'Tests & Checks',
	eyebrow: 'Find out before your users do',
	lede: 'Conditions live in your configuration and run every time. Tests live next to it and run when you ask.',
	description: 'Validation, preconditions, postconditions, check blocks, and terraform test / tofu test with plan tests, expected failures and mock providers.',
	filterHint: 'mock, assert, precondition…',
	sections: [
		{
			id: 'when', nav: 'What runs when', title: 'What runs when',
			blocks: [
				{ diagrams: [CheckTimeline], text: 'validation precondition postcondition check validate plan apply order' },
				{ table: { heads: ['Block', 'Goes in', 'If it fails'], rows: [
					['validation', '<code>variable</code>', 'Stops before planning. See <a href="/language#variables">Variables</a>'],
					['precondition', 'A <code>lifecycle</code> block or an <code>output</code>', 'Stops before that resource changes'],
					['postcondition', 'A <code>lifecycle</code> block', 'Stops after it changed, so nothing builds on it'],
					['check', 'The top level', 'Only warns'],
					['assert', 'A <code>check</code>, or a <code>run</code> in a test', 'Warns, or fails the test']
				] } }
			]
		},
		{
			id: 'conditions', nav: 'Conditions', title: 'Conditions',
			blocks: [
				{ cards: [
					{ title: 'Before and after', sample: 'testing/conditions', wide: true },
					{ title: 'check: warn, don’t stop', sample: 'testing/check' },
					{ title: 'Is it really up?', note: 'The data source belongs to the check, so a failed request is only a warning too.', sample: 'testing/check-http' }
				] }
			]
		},
		{
			id: 'tests', nav: 'Test files', title: 'Test files',
			intro: 'Each <code>run</code> plans or applies for real, then checks. Whatever the file created is destroyed at the end.',
			blocks: [
				{ cards: [
					{ title: 'main.tf', sample: 'testing/basic', quiet: true },
					{ title: 'tests/base.tftest.hcl', sample: 'testing/basic/tests/base.tftest.hcl' },
					{ title: 'Without a cloud account', note: 'Anything you don’t give a default gets a made-up value of the right type.', sample: 'testing/mock/tests/mock.tftest.hcl', wide: true }
				] },
				{ table: { heads: ['Command', 'What it does'], rows: [
					['terraform test', 'Runs <code>*.tftest.hcl</code> here and in <code>tests/</code>'],
					['terraform test -filter=tests/base.tftest.hcl', 'Only one file'],
					['terraform test -verbose', 'Prints the plan or state of every run'],
					['terraform test -var="site=gale"', 'Sets a variable for all of them'],
					['terraform test -junit-xml=report.xml', `A report your CI can read. ${TF}`]
				] } },
				{ table: { heads: ['In a test file', 'Does'], rows: [
					['command = plan', 'Quick, and creates nothing, but many values aren’t known yet'],
					['expect_failures = [var.site]', 'Passes only if that condition fails'],
					['run.creates_it.name', 'An output of an earlier run'],
					['module { source = "./tests/setup" }', 'Runs another module, for example to create a VPC first'],
					['override_resource { … }', 'Fakes one resource and keeps the rest real'],
					['override_module { … }', 'Fakes a whole module']
				] } }
			]
		},
		{
			id: 'tools', nav: 'Other tools', title: 'Other tools worth running',
			blocks: [
				{ table: { heads: ['Command', 'Finds'], rows: [
					['terraform fmt -check -recursive', 'Files that aren’t formatted'],
					['terraform validate', 'Typos, wrong types, missing arguments'],
					['tofu validate -lint=all', `Unused locals and confusing code. Experimental. ${TOFU}`],
					['tflint --recursive', 'Mistakes only the cloud would catch, such as an instance type that doesn’t exist'],
					['trivy config .', 'Security problems: public buckets, open ports, missing encryption'],
					['checkov -d .', 'The same kind of thing, with other rules'],
					['infracost breakdown --path .', 'What it’s going to cost'],
					['terraform-docs markdown .', 'Nothing, but it writes your module’s README tables']
				] } }
			]
		}
	]
};
