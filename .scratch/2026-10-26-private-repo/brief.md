# Brief: make the repository private

Seed for `/grill-with-docs`. Not a spec, not a ticket.

## Problem

`Fearles545/advocate-website` is public. Nothing in it is secret, yet a public
repository is the wrong default for this site:

1. **It is the advocate's business, not ours.** `.scratch/` holds her internal
   material — price drafts, her decisions, questions put to her. She never
   agreed to publish it.
2. **No margin for error.** Client material passes through the workflow (court
   decisions, instruction screenshots redacted for personal data). One wrong
   commit in a public repository is public at once and stays in its history; in
   a private one it can be fixed quietly. Advocate's secrecy raises the stakes.

Not a reason: security or code theft. The built HTML and JS bundle are public
on the live site anyway, and secrets are gitignored (`cloudflare/**/.env*`).

## Why it is public today

No recorded reason in the repo, git log or memory. Most likely: the site is
served by GitHub Pages, and on GitHub Free, Pages works only from a public
repository. `legal-flow` has no Pages site and is private at no cost.

## Current state (checked 2026-10-26)

- Pages: `legacy` build from branch `gh-pages`, CNAME
  `www.advocate-pensia.com.ua`, `custom_404: true`.
- `.github/workflows/deploy.yml`: on push to `main`, builds, copies
  `index.html` to `404.html`, adds `.nojekyll`, pushes
  `dist/advocate-website/browser` to `gh-pages`.
- DNS is on Cloudflare (NS `simon`/`brenna.ns.cloudflare.com`), proxied;
  `http://` → `https://` 301 is done by Cloudflare.
- The consultation form Worker is already on Cloudflare
  (`cloudflare/consultation-form/wrangler.toml`).
- Deploy runs take about 1 minute; 7 runs in the last 30 days.
- No unredacted client sources are tracked: `docs/court-cases/` holds only the
  guide; instruction images in `public/` are the published webp files.

**Blocker:** flipping the repository to private on GitHub Free unpublishes the
Pages site, so the live site goes down.

## Options

- **A. GitHub Pro ($4/month).** Upgrade, then flip visibility. Workflow, DNS and
  domain stay as they are. Smallest change, recurring cost.
- **B. Move hosting to Cloudflare Pages (free).** DNS and the Worker are already
  on Cloudflare. Change the deploy step (e.g. `wrangler pages deploy` from
  Actions, or Cloudflare's Git integration), repoint the DNS record, then flip
  visibility. Private-repo Actions minutes on Free (2000/month) far exceed
  current use. Risk: a hosting migration on a site that lives on SEO.

Leaning B: free, and the infrastructure is already there.

## Open questions for grilling

- A or B? Is $48/year worth avoiding a hosting migration?
- B: how does Cloudflare Pages treat `/path` vs `/path/`? Canonicals carry a
  trailing slash; a different redirect or a duplicate page is an SEO defect.
- B: how does Cloudflare Pages treat `404.html`? Today it is a copy of
  `index.html`; does a missing route still return status 404, or a soft 404?
- B: Actions-driven `wrangler pages deploy` or Cloudflare Git integration?
  Which Cloudflare account owns the Pages project, and where does the API
  token live?
- B: cutover order and rollback. Keep GitHub Pages running until Cloudflare
  serves the domain? What happens to the `gh-pages` branch and the Pages CNAME
  afterwards?
- What does "verified" mean after cutover? Which live checks (status codes,
  redirects, canonicals, sitemap, the form) prove nothing regressed?
- History has been public since 2025-03-08 and may already be cloned or
  archived. Accept that, or also scrub anything?
- Does the advocate need to be asked or told? Whose account should own the
  repository and the hosting?
