# Negaresh Yar - Project Rules & Global Settings

## Organization & Contact Information

1. **Phone Number**:
   - Official Contact Phone Number: `+989915147789` (or `09915147789` for local Iranian links).
   - Must be used in all Schema.org structured data (`telephone`), contact links, and messenger configs.

2. **City & Address**:
   - City / Location: **مشهد** (Mashhad)
   - Province / Region: **خراسان رضوی** (Khorasan Razavi)
   - Country: `IR`
   - Must be used wherever address, city (`addressLocality`), or postal location is referenced.

3. **Geographic Coordinates (Geo Location)**:
   - Latitude: `36.2972`
   - Longitude: `59.6067`
   - Must be used in all Schema.org `GeoCoordinates` objects across the app.

## GitHub Integration & Repository Target

1. **Canonical Repository**:
   - Repository: `yeganeh-nozadi20/Negar`
   - Canonical URL: `https://github.com/yeganeh-nozadi20/Negar`
   - Branch: `main`
   - This repository supersedes `marsiehgoumohammad-lang/negaresh-yar-1`. Do not use the former repository as the source of truth for future work unless the user explicitly requests it.

2. **Direct-main Workflow**:
   - Work directly on the existing remote `main` branch. Do not create task branches, review branches, or pull requests.
   - Before editing, inspect the latest remote `main`, the local working-tree status, existing modifications, and all relevant files; synchronize with the latest `main` without discarding user changes.
   - Stop if the working state is unsafe or contains changes that cannot be safely reconciled.
   - Make only the smallest authorized, task-scoped changes. Review the complete diff and verify that no unrelated or protected files were modified.
   - Run applicable lint, TypeScript, build, and tests before publishing.
   - Never commit or push automatically. Commit and push directly to `main` only when the user explicitly authorizes publication. Read-only audits must not modify files.

3. **Vercel Production Project**:
   - Project: `negar`
   - Connected repository: `yeganeh-nozadi20/Negar`
   - Production branch: `main`
   - Production domains include `negaresh-yar.ir` and `www.negaresh-yar.ir`.
   - A GitHub commit or push is not proof of a successful Vercel build or deployment. Verify build logs, deployment state, and the live production domain independently.
