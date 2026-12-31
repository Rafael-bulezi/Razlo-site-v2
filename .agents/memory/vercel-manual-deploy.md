---
name: Vercel manual deploy for razlo.digital
description: razlo.digital is deployed by the Vercel CLI, not by GitHub push — pushing to V3 does NOT deploy.
---

The `razlo` Vercel project (linked at `.vercel/project.json`, projectId `prj_euidbIEmRmOOVeyF1QTYnXdnjSmg`) is **not** connected to GitHub for automatic deploys. Pushing to `origin/V3` updates the repo but leaves production untouched — the live site keeps serving the previous build.

**Why:** The GitHub repo has no Vercel webhook and no deployment records; production deployments are created manually by the CLI and carry no git source.

**How to apply:** After merging to `V3`, run the deploy explicitly from the repo root:

```
npx vercel@latest --prod --yes
```

The build runs on Vercel's side (`pnpm --filter @workspace/razlo run build`, output `artifacts/razlo/dist/public`) and takes ~2 min. There is no global `vercel` binary and no `pnpm` on this machine — `npx vercel@latest` and `node scripts/prerender-seo.mjs` are the working invocations locally.

**Verify the deploy landed** by fetching the live HTML, not by trusting the CLI output: `https://www.razlo.digital/videos` must no longer contain removed project titles (`Reflecting the Glory of GOD`, `Christ Is Love`) and must contain the new ones (`Rule of Thumb`, `Leila Hormozi`). Vercel caches aggressively, so allow a minute or two and re-fetch.

Note the browser may render the site in Portuguese regardless of URL: `razlo_lang` in localStorage persists the last language choice.
