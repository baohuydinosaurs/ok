# NEON CODE ACADEMY — Progress Tracker

**Last updated:** 2026-11-28  
**Repository:** `baohuydinosaurs/ok`

## Overall status

- [x] Master product specification exists.
- [x] AI Collaboration Hub architecture plan exists.
- [x] AI task protocol exists.
- [x] Repository baseline inspected.
- [x] Repository collaboration instructions added.
- [x] Architecture baseline recorded.
- [x] Issue and PR templates added.
- [x] Initial repository CI workflow added.
- [ ] Application framework/engine selected.
- [ ] NEON Academy application scaffolded.
- [ ] AI Hub Worker scaffolded.
- [ ] MCP and provider integrations implemented.
- [ ] Unattended Claude worker implemented.
- [ ] Guarded auto-merge enabled and tested.

## Phase 0 — Repository baseline

**Status:** Complete (GitHub metadata and known root files inspected).

Findings:
- Default branch is `main`; repository is public.
- Connected GitHub identity has admin/push permissions.
- Root README is a minimal placeholder.
- `NEON_MASTER_PROMPT.md` and AI Hub design docs exist.
- No package.json, lockfile, app scaffold, CLAUDE.md, or CI existed at initial inspection.
- Repository metadata currently reports auto-merge disabled.

Files added in this baseline pass:
- `CLAUDE.md`
- `docs/NEON_ARCHITECTURE.md`
- `docs/NEON_PROGRESS.md`
- `.github/ISSUE_TEMPLATE/ai-task.yml`
- `.github/pull_request_template.md`
- `.github/workflows/ci.yml`

Commands executed:
- GitHub repository metadata and file-content API reads via the connected GitHub integration.
- No shell commands, package installation, build or test commands were run in a Codespaces/container environment.

## Phase 1 — GitHub collaboration workflow

**Status:** Bootstrap files committed; workflow execution not yet verified.

Added:
- AI task Issue form with acceptance criteria, risk, scope and test plan.
- Pull Request template with implementation and test evidence.
- CI workflow that validates repository baseline documents and conditionally runs available npm scripts when a package manifest and lockfile exist.

Not yet verified:
- Workflow run result on GitHub Actions.
- Branch protection/rulesets and required checks.
- Auto-merge capability (currently reported disabled).

## Next steps

1. Open a Codespace from `baohuydinosaurs/ok`, not the upstream template repository.
2. Inspect the full intended Game Studios/Web Engine source and choose the app foundation without guessing.
3. Run the initial CI workflow and fix any YAML/action/runtime issues.
4. Create the first small PR-based task to verify the Issue → branch → PR → CI loop.
5. Only then scaffold the Cloudflare Worker/D1 service in Phase 2.

## Reporting standard

Only mark a check as passed when an actual command or GitHub check result confirms it. If a command was not run, label it `not run`.
