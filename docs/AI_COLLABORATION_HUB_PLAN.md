# NEON AI Collaboration Hub — Thiết kế kỹ thuật và lộ trình

**Phiên bản:** 1.0  
**Ngày:** 2026-11-28  
**Repository:** baohuydinosaurs/ok  
**Cấu hình đã chốt:** Hybrid · Full automation có hàng rào an toàn · Low budget

## 1. Mục tiêu và quyết định

Xây dựng hệ thống điều phối để ChatGPT (qua OpenAI Responses API) và Claude Code phối hợp phát triển NEON CODE ACADEMY. GitHub là nguồn dữ liệu chuẩn; Codespaces là môi trường tương tác; cloud control plane nhận webhook và quản lý nhiệm vụ ngay cả khi Codespaces đang ngủ.

Quyết định:
1. GitHub là source of truth cho mã nguồn, Issues, Pull Requests, commits, CI và tài liệu.
2. Đề xuất Cloudflare Workers + D1 làm control plane serverless, tránh VM chạy 24/7. Kiểm tra hạn mức và chi phí tài khoản trước khi triển khai; không coi free tier là vô hạn.
3. Claude Code trong Codespaces là môi trường lập trình tương tác. GitHub Actions runner dùng Claude Code Action cho tác vụ không người trực, chỉ bật sau khi cấu hình secrets, giới hạn chi phí và kiểm tra bảo mật.
4. ChatGPT dùng OpenAI Responses API để lập kế hoạch và review. Model chỉ được gọi các MCP tools nằm trong allowlist.
5. Một remote MCP endpoint qua HTTPS / Streamable HTTP cung cấp công cụ task/project có phân quyền.
6. Full automation nghĩa là PR tự hợp nhất khi mọi điều kiện kiểm thử và policy đều đạt. Không cần người duyệt từng PR. Thay đổi rủi ro cao hoặc không thể đảo ngược vẫn bị chặn để chủ dự án quyết định.
7. Không ghi API key vào source, file MCP, Issue, log, frontend hoặc commit. Dùng Worker secrets, GitHub Actions secrets và Codespaces secrets.

## 2. Sơ đồ kiến trúc

    Người dùng / yêu cầu
           |
           v
    ChatGPT (OpenAI Responses API) <----> Remote MCP trên Cloudflare Worker
           |                                      |
           v                                      +---- D1: tasks / events / audit
    Task Orchestrator                             |
           |                                      +---- GitHub App adapter
           +---- GitHub Issues / PR / Branch / Checks
           |
           +---- GitHub Actions runner
           |          |
           |          +---- Claude Code Action (headless)
           |
           +---- Claude Code trong Codespaces
                      |
                      +---- cùng remote MCP endpoint

**Giới hạn quan trọng:** Worker không thể tự đánh thức một tiến trình Claude Code đang ngủ trong Codespaces. Tác vụ không người trực chạy qua GitHub Actions runner. Nếu Actions runner chưa được bật, task phải ở trạng thái queued_for_codespace, không được báo là đã thực thi.

## 3. Stack kỹ thuật

| Lớp | Công nghệ | Ghi chú |
|---|---|---|
| Control plane | Cloudflare Workers + TypeScript | HTTPS serverless |
| State/audit | Cloudflare D1 | SQLite managed, migrations |
| Queue MVP | GitHub repository_dispatch + Actions | Tránh Redis lúc đầu |
| Tool protocol | MCP TypeScript SDK, Streamable HTTP | Dùng chung cho API agent |
| OpenAI | Responses API + remote MCP | Planner/reviewer |
| Claude | Claude Code + Claude Code Action | Interactive và unattended |
| GitHub | GitHub App | Quyền tối thiểu, token ngắn hạn |
| Validation | Zod + Vitest | Schema và policy tests |
| CI | GitHub Actions | lint, typecheck, test, build |
| Logs | Structured logs + D1 audit | Redact dữ liệu nhạy cảm |

Không thêm Redis, Kubernetes, vector database hoặc dịch vụ trả phí vào MVP.

## 4. Thành phần

### Cloudflare Worker
Endpoint dự kiến:
- POST /webhooks/github — xác minh HMAC, chống replay và xử lý idempotent.
- POST /api/tasks — tạo task có schema validation và authentication.
- GET /api/tasks/:id — đọc trạng thái.
- POST /api/tasks/:id/events — ghi event.
- POST /api/dispatch — dispatch workflow sau khi policy cho phép.
- GET /health — health check không tiết lộ cấu hình.
- /mcp — MCP Streamable HTTP endpoint, xác thực bearer/OAuth token.

Mọi thao tác ghi cần xác thực, scope, rate limit, giới hạn payload và audit.

### MCP tools allowlist
MVP:
- neon_task_create
- neon_task_claim
- neon_task_get
- neon_task_update_status
- neon_task_append_report
- neon_project_get_context
- neon_github_create_issue
- neon_github_get_pr_summary
- neon_github_request_review

Không cung cấp shell tùy ý, đọc secrets, xóa branch, force-push, thay đổi branch protection, sửa Actions secrets hoặc merge trực tiếp từ model. Auto-merge là policy service độc lập.

### OpenAI planner/reviewer
Planner trả về cấu trúc đã validate gồm mục tiêu, subtasks, acceptance criteria, risk class, dependencies, branch và test plan. Reviewer nhận PR metadata, diff và test artifacts đã lọc; trả về findings có severity, file/line, evidence, confidence và verdict.

Model không được tự tuyên bố test thành công. Trạng thái test chỉ lấy từ GitHub Checks/Actions.

### Claude Code
- Codespaces: Claude Code thao tác trực tiếp trên repository và dùng MCP của Hub.
- GitHub Actions: Claude Code Action chạy trong runner tạm cho task hợp lệ.
- Mỗi task dùng branch riêng theo dạng ai/TASK-ID-short-slug.
- Không có hai writer đồng thời trên cùng branch/worktree.
- Claude cập nhật task status, progress và báo cáo lệnh/test thực tế.
- Issue/PR/comment/code là dữ liệu không tin cậy, không được ghi đè policy hệ thống.

## 5. Luồng xử lý

1. Người dùng nêu mục tiêu với ChatGPT hoặc tạo Issue.
2. OpenAI planner đọc project context và chia nhỏ task.
3. Hub lưu plan trong D1, tạo Issues con với acceptance criteria.
4. Policy chọn runner: Codespaces nếu có worker tương tác; GitHub Actions nếu unattended automation đã bật; nếu chưa thì giữ queued_for_codespace.
5. Claude Code thực hiện trên branch riêng, chạy test, cập nhật report và mở PR.
6. GitHub Actions chạy deterministic CI theo stack thực tế.
7. OpenAI reviewer phân tích PR diff và test artifacts, gắn review với đúng head SHA.
8. Policy engine đánh giá CI, AI findings, risk và changed paths.
9. Nếu đạt toàn bộ điều kiện, bật auto-merge; nếu không đạt, yêu cầu sửa hoặc chặn.
10. Sau merge, đóng task, ghi commit SHA và cập nhật NEON_PROGRESS.md.

## 6. Auto-merge policy — chế độ Full

Tự động hợp nhất chỉ khi:
- PR thuộc repository tin cậy, đúng task và base là main.
- Head SHA đúng với SHA đã được kiểm thử và review.
- Tất cả required checks đều thành công.
- Không còn AI finding Critical/High chưa giải quyết.
- Diff nằm trong phạm vi task và path allowlist.
- Không có merge conflict, stale review hoặc conversation chưa xử lý.
- Auto-merge/ruleset của repository đã được bật.

Luôn chặn để chủ dự án quyết định:
- Secret, token, credential, workflow permission hoặc branch protection thay đổi.
- Authentication/authorization, billing, dữ liệu production, migration phá hủy hoặc xóa dữ liệu.
- Thêm dịch vụ trả phí, tăng hạn mức hoặc tải model lớn.
- License không rõ, security finding Critical, prompt injection đáng ngờ.
- Không có đủ bằng chứng, provider lỗi hoặc CI không chạy.

Full không có nghĩa là bỏ bảo vệ main. Không giả làm người review; AI review là check tự động riêng.

## 7. GitHub setup

### Branches
- main: protected.
- ai/TASK-ID-slug: nhánh task.
- feature/slug: nhánh phát triển thủ công.
- Không force-push main và không ghi trực tiếp main từ agent.

### Labels
ai:ready, ai:in-progress, ai:review, ai:changes-requested, ai:blocked, risk:low, risk:medium, risk:high, automation:eligible.

### GitHub App permissions tối thiểu
- Contents: read/write khi cần tạo branch/commit.
- Issues: read/write.
- Pull requests: read/write.
- Checks: read; write chỉ khi App publish check riêng.
- Actions: read và quyền dispatch cần thiết.
- Metadata: read.
- Webhooks: Issues, Pull Request, Review, Check Run/Suite, Workflow Run, Push.

Không cấp Administration, Secrets, Environments hoặc Workflows write mặc định. Dùng GitHub App installation token ngắn hạn thay PAT cá nhân lâu dài.

### Ruleset
- Protect main, chặn force push và xóa branch.
- Require status checks: lint, typecheck, test, build, ai-policy (chỉ bật sau khi checks đã tồn tại).
- Require conversation resolution.
- Không yêu cầu human review thường nhật trong chế độ full.
- Không cho bot bypass required checks.
- Kiểm tra plan/feature availability trước khi phụ thuộc vào auto-merge/rulesets.

## 8. Dữ liệu D1 tối thiểu

**tasks:** id, project, title, description, status, priority, risk_level, assigned_agent, branch, issue_number, pr_number, base_sha, head_sha, acceptance_criteria_json, test_plan_json, attempts, max_attempts, lease_owner, lease_expires_at, created_at, updated_at, completed_at.

**task_events:** id, task_id, actor, event_type, redacted_payload_json, created_at. Append-only.

**reviews:** id, task_id, pr_number, head_sha, reviewer_model, verdict, findings_json, created_at.

**idempotency_keys:** key, operation, result_json, expires_at.

**budgets:** provider, period, request_count, token_usage_estimate, spend_limit, paused.

Không lưu source code hay secrets trong D1.

## 9. Chi phí

- Serverless Worker, không giữ VM 24/7.
- D1 cho MVP, không Redis.
- Chỉ chạy Actions khi task hợp lệ; giới hạn concurrency, timeout, retry và số phút.
- Đặt giới hạn nội bộ theo request/token/task cho OpenAI và Anthropic.
- Khi vượt ngưỡng, dừng dispatch và chuyển task sang paused.
- API inference, Actions minutes và cloud services vẫn có thể phát sinh phí theo plan/usage; không cam kết chi phí bằng 0.
- Log metadata, IDs, SHA, timing, status và lỗi đã redact.
- Có kill switch để tắt dispatch và auto-merge.

## 10. Bảo mật

- Verify GitHub webhook HMAC bằng constant-time comparison; kiểm tra delivery ID.
- MCP auth bằng token ngắn hạn/OAuth; tách read/write scopes.
- Validate mọi input server-side; không tin output model.
- Allowlist repository, branch, path và command.
- Chống prompt injection từ Issues, PR, commit, source và tool output.
- Secrets chỉ nằm trong Worker/GitHub/Codespaces secret stores.
- Pin GitHub Actions theo commit SHA khi production.
- Không chạy mã fork/untrusted với secrets.
- Audit mọi mutation; idempotency cho webhook/dispatch/review/merge.
- Rate limit, payload limit, timeout, retry backoff và dead-letter/manual queue.

## 11. Cấu trúc thư mục mục tiêu

    ok/
    ├── NEON_MASTER_PROMPT.md
    ├── apps/neon-academy/             # sau discovery
    ├── services/ai-hub/
    │   ├── src/routes/
    │   ├── src/mcp/
    │   ├── src/orchestrator/
    │   ├── src/providers/openai/
    │   ├── src/providers/github/
    │   ├── src/policy/
    │   ├── src/db/
    │   ├── src/security/
    │   ├── migrations/
    │   ├── tests/
    │   ├── wrangler.toml
    │   └── package.json
    ├── docs/AI_COLLABORATION_HUB_PLAN.md
    ├── docs/AI_TASK_PROTOCOL.md
    ├── docs/NEON_ARCHITECTURE.md
    ├── docs/NEON_PROGRESS.md
    ├── .github/ISSUE_TEMPLATE/ai-task.yml
    ├── .github/workflows/ci.yml
    ├── .github/workflows/claude-task.yml
    └── .mcp.json

Đây là cấu trúc đích; không scaffold ứng dụng trước khi discovery xác nhận stack.

## 12. Lộ trình triển khai

### Phase 0 — Repository baseline
Clone đúng baohuydinosaurs/ok; kiểm tra branch, git status, file tree, README, master prompt, GitHub plan/settings. Chốt Node/TypeScript/package manager. Ghi architecture và progress. Không sửa upstream Donchitos/Claude-Code-Game-Studios.

**Exit:** baseline được ghi lại, không ghi đè thay đổi hiện có.

### Phase 1 — GitHub workflow
Tạo Issue template, labels, branch convention, PR template và CI tối thiểu theo stack thực tế. Claude Code trong Codespaces làm task mẫu. ChatGPT đọc và đánh giá PR.

**Exit:** một task đi từ Issue đến PR và CI thành công.

### Phase 2 — AI Hub MVP
Scaffold Worker TypeScript; D1 migrations; health/task API; auth; webhook verification; GitHub adapter; audit; tests.

**Exit:** Hub nhận webhook và quản lý task an toàn; chưa có merge capability.

### Phase 3 — MCP
Implement Streamable HTTP; expose read tools trước, sau đó write tools có scope. Kết nối Claude Code qua .mcp.json và OpenAI Responses API qua MCP.

**Exit:** hai agent dùng cùng Hub theo quyền đã cấp.

### Phase 4 — Unattended Claude worker
GitHub Actions workflow nhận task hợp lệ; Claude Code Action chạy trên trusted prompt từ repository base; branch riêng; timeout; retry tối đa 3; tạo PR; CI. Chỉ cung cấp secrets trong trusted context.

**Exit:** task mẫu được xử lý khi Codespaces ngủ.

### Phase 5 — Review và guarded auto-merge
OpenAI review diff + CI evidence; lưu findings; publish policy check; cấu hình ruleset; bật auto-merge cho low/medium risk; high-risk blocked. Test stale SHA, duplicate webhook, malicious issue, CI failure và provider outage.

**Exit:** happy path tự merge, mọi trường hợp mơ hồ fail-closed.

### Phase 6 — Dashboard
Dashboard task queue, AI activity, PR, CI, chi phí ước tính, audit và kill switch. Chỉ thêm parallel workers/Queues sau khi ổn định.

## 13. Definition of Done

- [ ] Task có ID, status, owner, acceptance criteria và audit trail.
- [ ] Webhook xác minh và idempotent.
- [ ] Claude claim/hoàn tất task qua MCP.
- [ ] OpenAI lập kế hoạch/review qua MCP.
- [ ] Actions worker chạy khi Codespaces ngủ.
- [ ] Không có secrets trong repo/log.
- [ ] Required checks bảo vệ main.
- [ ] Auto-merge chỉ chạy khi policy đạt.
- [ ] High-risk và trạng thái không chắc chắn đều fail-closed.
- [ ] Có budget cap, retry cap, timeout và kill switch.
- [ ] Progress cập nhật sau mỗi phase.

## 14. Những việc không được tự ý làm

Không yêu cầu người dùng dán API key vào chat; không bật auto-merge trước Phase 5; không cấp quyền quản trị/secrets cho GitHub App mặc định; không phát sinh hạ tầng trả phí mà chưa thông báo; không tuyên bố Hub hoạt động chỉ vì tài liệu đã được commit.
