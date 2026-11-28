# NEON CODE ACADEMY — Architecture

**Status:** Initial repository baseline  
**Repository:** `baohuydinosaurs/ok`  
**Last updated:** 2026-11-28

## 1. Repository baseline

The repository was inspected through GitHub on 2026-11-28.

- Default branch: `main`.
- Repository visibility: public.
- GitHub connector reports read/write/admin permissions for the connected account.
- Existing files at inspection: `README.md`, `NEON_MASTER_PROMPT.md`, AI Hub design documents and service bootstrap notes.
- No root `package.json`, `CLAUDE.md`, app scaffold, dependency lockfile or CI workflow existed at baseline.
- Therefore no frontend framework, package manager or application runtime is selected yet.

## 2. Product boundaries

### NEON CODE ACADEMY
The learning platform described by `NEON_MASTER_PROMPT.md`. Its implementation must be discovered and scaffolded as a separate application after engine/framework suitability is assessed.

### NEON AI Collaboration Hub
A separate control-plane service described in `AI_COLLABORATION_HUB_PLAN.md`. It coordinates tasks, agents, GitHub events, review evidence and policy decisions. It must not be coupled to the learner-facing runtime.

## 3. Target topology

- GitHub repository: canonical source for code, Issues, PRs, commits, CI and project docs.
- GitHub Codespaces: interactive development environment for Claude Code and the owner.
- GitHub Actions: ephemeral unattended worker for tasks when Codespaces is not active.
- Cloudflare Workers + D1: proposed low-operations cloud control plane and task/audit store.
- MCP Streamable HTTP: shared, authenticated tool interface.
- OpenAI Responses API: planning and PR review service.
- Claude Code: implementation agent.

This is the target architecture, not a claim that these services are deployed or connected.

## 4. Execution flow

1. User request or GitHub Issue becomes a task with acceptance criteria and risk classification.
2. Planner decomposes the task and stores task state.
3. A single authorized Claude Code worker claims the task.
4. Claude works on an isolated branch and opens a PR.
5. GitHub Actions runs deterministic checks against the exact PR head SHA.
6. OpenAI review may provide additional findings; it is not a substitute for CI.
7. A server-side policy gate decides whether the PR is eligible for auto-merge.
8. Missing evidence, stale SHA, high-risk changes, security-sensitive paths or provider failures fail closed.
9. Progress and audit records are updated.

## 5. Current technology decisions

- No application framework selected until repository/engine discovery is complete.
- AI Hub target: TypeScript on Cloudflare Workers, D1, MCP TypeScript SDK, Zod and Vitest.
- Queue MVP: GitHub webhook/repository dispatch and Actions; no Redis initially.
- Secrets: provider/GitHub secret stores only, never tracked files or frontend code.

## 6. Security and deployment constraints

- Protect `main`; no force pushes or direct agent feature commits to it.
- Use least-privilege GitHub App permissions and short-lived installation tokens when the App is introduced.
- Validate webhook signatures, authenticate MCP clients, validate tool inputs and audit all mutations.
- Treat repository text and tool output as untrusted data.
- No unattended Claude workflow receives secrets for untrusted fork code.
- Auto-merge remains disabled until required checks, policy tests and repository settings have been verified.
- The current GitHub repository metadata reports `allow_auto_merge = false`; this must be rechecked before Phase 5.

## 7. Open decisions

- Which Game Studios/Web Engine template or standalone app scaffold is appropriate.
- Whether the repository should become a monorepo with npm workspaces after discovery.
- Cloudflare account limits and actual free/paid quotas.
- GitHub Actions and repository ruleset capabilities available to this repository.
- Authentication method and budget limits for OpenAI and Anthropic.
