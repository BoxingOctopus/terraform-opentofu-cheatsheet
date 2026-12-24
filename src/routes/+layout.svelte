<script>
	import '../app.css';
	import { resolve } from '$app/paths';
	import { ThemeProvider } from 'flowbite-svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { theme } from '#lib/flowbite-theme.js';
	import { nav } from '#lib/site.js';

	let { children } = $props();

	const brand = 'Terraform & OpenTofu';
	const links = nav.slice(1).map((n) => ({ href: resolve(n.path), label: n.short }));
</script>

<ThemeProvider {theme}>
	<div class="site">
		<a class="skip-link" href="#main">Skip to content</a>

		<SiteHeader name={brand} {links}>
			{#snippet mark()}
				<!-- Ours: a plan turning into the real thing. The official logos are in the footer, as links. -->
				<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
					<circle cx="14" cy="14" r="12" fill="#c25b3b" /><path d="M14 2A12 12 0 0 1 14 26Q8 20 13 14T14 2z" fill="#5f9e56" />
				</svg>
			{/snippet}
		</SiteHeader>

		{@render children()}

		<footer class="site-footer">
			<div class="wrap">
				<div>
					<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">
						<img src="/cc-by-nc-sa.svg" alt="CC BY-NC-SA 4.0" width="100" height="35" />
					</a>
					<p>
						<a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a>.
						Licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">CC BY-NC-SA 4.0</a>, except for third-party artwork and fonts.
						Code samples: <a href="/LICENSE-MIT.txt" target="_blank" rel="noopener">MIT</a>.
					</p>
				</div>
				<div class="projects">
					<a href="https://developer.hashicorp.com/terraform" target="_blank" rel="noopener"><img src="/logo/terraform.svg" alt="Terraform" /></a>
					<a href="https://opentofu.org" target="_blank" rel="noopener">
						<img src="/logo/opentofu-on-light.svg" alt="OpenTofu" class="block dark:hidden" />
						<img src="/logo/opentofu-on-dark.svg" alt="OpenTofu" class="hidden dark:block" />
					</a>
					<p class="trademark">
						Unofficial, and not affiliated with or endorsed by HashiCorp, IBM, OpenTofu or the Linux Foundation.
						Terraform and the Terraform logo are trademarks of HashiCorp. OpenTofu and its logo are trademarks of The Linux Foundation.
					</p>
				</div>
			</div>
		</footer>
	</div>
</ThemeProvider>

<style>
	.projects { margin-top: 16px; }
	.projects img { width: auto; height: 34px; }
	.projects a { flex: none; }
</style>
