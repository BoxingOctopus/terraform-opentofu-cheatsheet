/* global __SITE_URL__ */
// Site-wide metadata used by the navigation, <Seo>, the sitemap and robots.txt.

export const siteName = 'The Terraform & OpenTofu Cheat Sheet';

/** The releases the samples are tested with. Keep in step with .github/workflows/test.yml. */
export const versions = { terraform: '1.17', tofu: '1.13' };

/** Absolute origin, e.g. "https://example.vercel.app", or '' when unknown (local dev). */
export const siteUrl = __SITE_URL__;

/** Social share image, served from /static. */
export const shareImage = {
	path: '/og-image.png',
	width: 1200,
	height: 630,
	alt: 'The Terraform and OpenTofu Cheat Sheet: a half-terraformed Mars, with the next buildings drawn as dashed plans'
};

/** Every page, in reading order. `short` is for the header, where all of them share one row. */
export const nav = /** @type {const} */ ([
	{ path: '/', label: 'Cheat Sheet', short: 'Cheat Sheet', blurb: 'Commands, blocks, reading a plan' },
	{ path: '/language', label: 'Language', short: 'Language', blurb: 'Types, loops, functions, variables' },
	{ path: '/resources', label: 'Resources', short: 'Resources', blurb: 'count, for_each, lifecycle, providers' },
	{ path: '/state', label: 'State', short: 'State', blurb: 'Backends, encryption, moving and importing' },
	{ path: '/modules', label: 'Modules', short: 'Modules', blurb: 'Writing, calling and versioning them' },
	{ path: '/testing', label: 'Tests & Checks', short: 'Tests', blurb: 'Conditions, test files, mocks' },
	{ path: '/secrets', label: 'Secrets & CI', short: 'Secrets & CI', blurb: 'Ephemeral values, pipelines, OIDC' },
	{ path: '/differences', label: 'Terraform vs OpenTofu', short: 'TF vs Tofu', blurb: 'What each has that the other doesn’t' },
	{ path: '/errors', label: 'Errors & Fixes', short: 'Errors', blurb: 'What went wrong, and what to type' }
]);

/** @param {string} path */
export const absolute = (path) => (siteUrl ? siteUrl + path : path);
