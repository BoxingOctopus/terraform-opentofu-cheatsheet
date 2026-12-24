# The Terraform & OpenTofu Cheat Sheet

A static reference site for Terraform 1.17 and OpenTofu 1.13, in nine pages: the cheat sheet itself, the language, resources, state, modules, tests, secrets and CI, the differences between the two tools, and common errors with their fixes.

A switch on every page picks `terraform` or `tofu`, and the commands follow. Every page has a live filter, and every sample and command copies with a click.

## Development

Built with SvelteKit, Tailwind CSS 4, [flowbite-svelte](https://flowbite-svelte.com/) and `@sveltejs/adapter-static`; every page is prerendered.

```bash
npm install
npm run dev            # local dev server
npm run check          # type-check
npm test               # sample parser and highlighter
npm run test:samples   # runs every sample with both tools, takes about a minute
npm run build          # static output in ./build (or .vercel/output on Vercel)
```

`npm run test:samples` needs `terraform` and `tofu` on the PATH. It creates nothing outside a temporary folder and never calls a cloud. Building the site needs neither.

## Layout

- `samples/<page>/<name>/`: the configurations shown on the site, with what each tool printed in `expected.txt`, or `expected.tofu.txt` where OpenTofu differs
- `samples/console/`: expressions, with the values both consoles gave
- `src/lib/content/`: one file per page, with its text, tables and the samples it shows
- `src/lib/diagrams/`: one SVG component per diagram, plus the interactive count lab
- `src/lib/components/Scene.svelte`: the banner. Each page builds one more thing on Mars
- `src/skeleton.css`: the layout shared by all the cheat sheet sites. Don't change it here only

### Adding a sample

Add a folder with a `main.tf`. Its first line says how to check it, and the markers say what to show:

```hcl
# check: plan, tofu only
# show
resource "terraform_data" "dome" {}
# end
```

The checks are `validate`, `plan`, `apply`, `test`, `query` and `fails`. Leave out the “only” part to run both tools. A `before/` folder is applied first, to give the sample some state. `npm run test:samples -- --bless name` writes the expected files; check the diff before you commit it.

### Moving to new versions

Change the versions in `.github/workflows/test.yml` and `src/lib/site.js`, bless the samples, and update the home page, the difference table and “What's new”.

## Deploying

Import the repo into Vercel. It detects SvelteKit and needs no settings. Canonical URLs, Open Graph tags, `robots.txt` and the sitemap use the production domain; set `SITE_URL` to override it. The address has no product name in it, because neither HashiCorp nor the Linux Foundation allows its marks in domain names.

## License

[![CC BY-NC-SA 4.0](static/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

| What | License |
| --- | --- |
| Code samples: everything in `samples/`, plus the snippets shown on the site | [MIT](LICENSE-MIT) |
| Everything else: text, diagrams, design and site code | [CC BY-NC-SA 4.0](LICENSE) |
| Third-party logos and fonts | Their own terms, listed under Credits |

## Credits

This is an unofficial reference, not affiliated with or endorsed by HashiCorp, IBM, OpenTofu or the Linux Foundation.

- Terraform and the Terraform logo are trademarks of HashiCorp. OpenTofu and its logo are trademarks of The Linux Foundation. Both logos are unmodified copies, from [@hashicorp/flight-icons](https://www.npmjs.com/package/@hashicorp/flight-icons) and [opentofu/brand-artifacts](https://github.com/opentofu/brand-artifacts). The [HashiCorp](https://www.hashicorp.com/trademark-policy) and [Linux Foundation](https://www.linuxfoundation.org/legal/trademark-usage) policies allow them as links to the projects, so keep them that way.
- Barlow, Barlow Condensed and Martian Mono are under the SIL Open Font License.

---

[A Boxing Octopus Creative Project](https://boxingoctop.us).
