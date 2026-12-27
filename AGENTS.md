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
   - Primary branch: `main`
   - This repository supersedes `marsiehgoumohammad-lang/negaresh-yar-1`. Do not use the former repository as the source of truth unless the user explicitly requests it.

2. **Branching & Pull Request Policy**:
   - The default workflow is to work directly on the existing remote `main` branch.
   - Creating a task, feature, or review branch is permitted when the user explicitly instructs you to create or use a branch. Do not create branches on your own.
   - Work performed on an explicitly requested non-main branch must remain isolated there. Do not merge it, open a pull request, push it into `main`, or deploy it unless the user separately gives clear authorization for that next action.
   - A branch-only task must not trigger a Vercel deployment or consume Vercel build/deployment quota. Before creating or pushing a branch, verify that the Vercel project will not automatically build preview deployments for it; if that cannot be guaranteed, stop and explain the limitation before pushing.
   - Pull requests are not part of the default workflow. Create one only when the user explicitly asks for a pull request.
   - Before editing, inspect the latest remote `main`, the target branch, local working-tree status, existing modifications, and all relevant files. Synchronize safely; never overwrite or discard user changes.
   - Stop if the working state is unsafe or changes cannot be reconciled. Make only the smallest authorized, task-scoped changes.
   - Review the complete diff and confirm no unrelated or protected files were modified. Run applicable lint, TypeScript, build, and tests before publication.
   - Never commit or push automatically. Commit and push only when the user explicitly authorizes saving/publishing the changes. For an authorized direct-main publication, commit and push to `main`; do not create a branch or PR unless specifically requested.
   - Read-only audits must not modify files.

3. **Vercel Production Project & Deployment Policy**:
   - Project: `negar`
   - Connected repository: `yeganeh-nozadi20/Negar`
   - Production branch: `main`
   - Production domains include `negaresh-yar.ir` and `www.negaresh-yar.ir`.
   - A GitHub commit or push is not proof of a successful Vercel build or deployment. Verify build logs, deployment state, and the live production domain independently.
   - Do not deploy branches, previews, or non-production work unless the user explicitly authorizes it. Branch-only work must not consume Vercel build/deployment resources.
   - When the user explicitly orders publication to the live production site, use the lowest-resource reliable deployment path: complete code checks locally or in the available non-Vercel environment first; avoid preview deployments and redundant builds; deploy only the intended `main` revision to the production project; run only one production deployment after validation; and do not trigger duplicate deployments or unnecessary Vercel operations.
   - Prefer the project's normal Git-to-Vercel production integration when it provides a single production deployment for the authorized `main` commit. If a manual production deployment is necessary, verify the exact target and revision first and use one deployment only. Never trade away required validation or production safety merely to reduce usage.
   - After deployment, verify the exact deployed commit SHA, successful build logs, production-ready state, expected domains, and that the live site serves that revision. If any status cannot be verified, report it as unverified and do not claim success.
