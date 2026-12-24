import CountLab from '#lib/diagrams/CountLab.svelte';
import Graph from '#lib/diagrams/Graph.svelte';
import Replacement from '#lib/diagrams/Replacement.svelte';
import { TF, TOFU } from './tags.js';

/** @type {import('#lib/types.js').Guide} */
export const guide = {
	title: 'Resources',
	eyebrow: 'How many, in what order, and what happens on change',
	lede: 'Most surprises in a plan come from one of three things: how a resource is numbered, what it depends on, or how it gets replaced.',
	description: 'count, for_each and enabled, dependencies, lifecycle rules, provider aliases, provisioners and actions in Terraform and OpenTofu, with an interactive count vs for_each demo.',
	filterHint: 'for_each, alias, lifecycle…',
	sections: [
		{
			id: 'many', nav: 'count & for_each', title: 'count and for_each',
			blocks: [
				{ diagrams: [CountLab], text: 'count for_each index key remove shift replace interactive' },
				{ cards: [
					{ title: 'for_each: one per key', note: 'Takes a map or a set of strings. AWS provider 6 lets each resource pick its own <code>region</code>.', sample: 'resources/for-each', wide: true },
					{ title: 'for_each over another resource', sample: 'resources/chain' },
					{ title: 'count: zero or one', sample: 'resources/count', quiet: true },
					{ title: 'enabled: zero or one, without the [0]', sample: 'resources/enabled', wide: true }
				] },
				{ table: { heads: ['Address', 'Points to'], rows: [
					['aws_iam_user.crew', 'All of them'],
					['aws_iam_user.crew["ada"]', 'One, made with <code>for_each</code>. In a shell, wrap it in single quotes'],
					['aws_iam_user.crew[0]', 'One, made with <code>count</code>'],
					['module.base["gale"].aws_vpc.main', 'One inside a module'],
					['values(aws_iam_user.crew)[*].arn', 'An attribute of each, as a list']
				] } }
			]
		},
		{
			id: 'order', nav: 'Dependencies', title: 'Dependencies',
			intro: 'Referring to another resource is what creates the order. Everything else runs at the same time, ten at once.',
			blocks: [
				{ diagrams: [Graph], text: 'graph dependency order parallel reference depends_on wave' },
				{ cards: [{ title: 'depends_on, for what a reference can’t show', sample: 'resources/depends-on', wide: true }] },
				{ callout: { kind: 'warn', title: 'Not on modules, if you can avoid it', html: '<code>depends_on</code> on a module makes its data sources wait until apply, which fills your plan with <code>(known after apply)</code>. Pass a value from one to the other instead.' } }
			]
		},
		{
			id: 'lifecycle', nav: 'Lifecycle', title: 'Lifecycle rules',
			blocks: [
				{ diagrams: [Replacement], text: 'create_before_destroy replace downtime destroy create order' },
				{ cards: [
					{ title: 'No gap, no fighting the autoscaler', sample: 'resources/lifecycle' },
					{ title: 'Two locks on a database', sample: 'resources/guard' },
					{ title: 'Replace when something else changes', sample: 'resources/replace-triggered', wide: true }
				] },
				{ table: { heads: ['Rule', 'Does'], rows: [
					['create_before_destroy = true', 'The new one exists before the old one goes. Needs names that don’t clash'],
					['prevent_destroy = true', 'Fails any plan that would destroy it. Useless once the block itself is deleted'],
					['ignore_changes = [tags]', 'Leaves those attributes alone after creation. <code>all</code> ignores everything'],
					['replace_triggered_by = [x.y]', 'Replaces this when that changes'],
					['destroy = false', 'Forgets it instead of destroying it'],
					['enabled = var.on', `Zero or one, without <code>count</code>. ${TOFU}`],
					['action_trigger { … }', `Runs an action before or after a change. ${TF}`]
				] } }
			]
		},
		{
			id: 'providers', nav: 'Providers', title: 'More than one provider',
			blocks: [
				{ cards: [
					{ title: 'A second account', sample: 'resources/alias' },
					{ title: 'One provider per account', note: 'Give the provider a longer list than the resource, so it’s still there to clean up when you remove an account.', sample: 'resources/provider-for-each' }
				] }
			]
		},
		{
			id: 'scripts', nav: 'Scripts & actions', title: 'Scripts and actions',
			blocks: [
				{ cards: [
					{ title: 'Run a script when it changes', note: '<code>terraform_data</code> is built in, and replaces <code>null_resource</code>.', sample: 'resources/terraform-data' },
					{ title: 'Actions', note: 'Run one by hand with <code>terraform apply -invoke=action.aws_lambda_invoke.announce</code>.', sample: 'resources/actions' }
				] },
				{ callout: { kind: 'warn', title: 'Provisioners are a last resort', html: 'They don’t show up in plans, and if one fails, the resource is marked for replacement. Look for a resource, <code>user_data</code> or a prebuilt image first.' } }
			]
		}
	]
};
