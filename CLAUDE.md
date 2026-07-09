# CLAUDE.md

Guidance for working in this repo — the Tawqi3i app documentation site (Next.js + Nextra, deployed to GitHub Pages).

## "Last updated" timestamps

Each doc page's "Last updated on ..." footer is **automatic** — it's a built-in `nextra-theme-docs` feature, not something to maintain by hand. At build time, Nextra runs `git log` against each `.mdx` file and renders its most recent commit date. It is per-file, so a page only shows a new date once that specific file is committed again.

This requires the CI checkout to have full git history — `.github/workflows/deploy.yml` already sets `fetch-depth: 0` for this reason. Do not change that to a shallow checkout, or every page's timestamp will break.

If a page seems to show a stale date, that's expected: it means the page's content hasn't actually changed since then, not that the mechanism is broken.

## Unused metadata script (do not confuse with the above)

`scripts/update-doc-metadata.js`, `docs-site-metadata.json`, and `components/branch-badge.tsx` are a separate, home-grown mechanism (site-wide "branch + last updated" badge) that predates the built-in Nextra timestamp above. `BranchBadge` is not imported/rendered on any page, so it currently has no visible effect. Treat it as dead code — either wire `<BranchBadge />` into a layout if a site-wide badge is wanted, or remove the script/JSON/component together.

## Deployment

Push to `main` → `.github/workflows/deploy.yml` builds the static export (`next build` with `output: 'export'`) and publishes it to GitHub Pages. Live URL: https://elias-tawqi3i.github.io/app-docs/
