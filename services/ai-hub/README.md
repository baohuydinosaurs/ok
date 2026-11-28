# NEON AI Collaboration Hub — Service Bootstrap

Thư mục này dành cho dịch vụ điều phối độc lập. **Service chưa được triển khai.** Xem [architecture and rollout plan](../../docs/AI_COLLABORATION_HUB_PLAN.md) và [task protocol](../../docs/AI_TASK_PROTOCOL.md).

## Runtime mục tiêu

- Cloudflare Workers
- TypeScript
- MCP TypeScript SDK với Streamable HTTP
- Cloudflare D1 cho task state, audit và idempotency
- OpenAI Responses API cho planning/review
- GitHub App cho thao tác repository

## Slice triển khai đầu tiên

1. Tạo Worker project từ template TypeScript Cloudflare đang được hỗ trợ.
2. Bật strict TypeScript, lint, Vitest và Zod.
3. Implement GET /health.
4. Tạo D1 migrations cho tasks, task_events, reviews, idempotency_keys và budgets.
5. Implement webhook signature verification và read-only task API.
6. Thêm MCP read tools; sau đó mới triển khai write tools có scope.
7. Thêm OpenAI và GitHub adapters sau interface.
8. Viết policy tests trước khi bật dispatch hoặc merge.

## Local development

Không commit credentials. Dùng local untracked environment files hoặc Wrangler secrets. Chỉ thêm .dev.vars.example với placeholder sau khi Worker scaffold tồn tại.

## Trạng thái hiện tại

- [x] Architecture và task contract đã được tài liệu hóa.
- [ ] Worker scaffold.
- [ ] D1 schema và migrations.
- [ ] GitHub webhook verification.
- [ ] MCP endpoint.
- [ ] OpenAI Responses adapter.
- [ ] Claude Code Codespaces MCP connection.
- [ ] Unattended Claude Actions worker.
- [ ] Guarded auto-merge.

Chưa có runtime hay workflow tự động nào được tuyên bố là đang hoạt động.
