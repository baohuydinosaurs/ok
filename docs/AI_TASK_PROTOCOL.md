# NEON AI Task Protocol

**Version:** 1.0  
**Status:** Proposed contract for AI Hub MVP

## 1. Nguyên tắc

- GitHub là nguồn chuẩn cho mã nguồn và review artifacts; Hub lưu trạng thái task và event append-only.
- Mỗi task có ID ổn định và chỉ một writer đang hoạt động.
- ChatGPT lập kế hoạch/review; Claude Code triển khai; CI báo kết quả kiểm thử thực tế.
- Model response không phải bằng chứng rằng lệnh/test đã chạy.
- Tool input/output phải được validate và policy-check.
- Mọi write operation cần authentication, scope, audit và idempotency.
- Mặc định tối đa 3 lần tự sửa.
- Timeout mặc định 30 phút/task, điều chỉnh theo loại việc.
- Agent không force-push hoặc ghi trực tiếp main.

## 2. Task envelope

Các trường bắt buộc:
- schema_version: phiên bản schema.
- task_id: ID duy nhất dạng NEON-YYYYMMDD-0001.
- project: NEON_CODE_ACADEMY.
- title, description.
- created_by: chatgpt | user | github.
- assigned_to: claude_code | codespaces | github_actions.
- reviewed_by: openai_responses.
- priority: low | normal | high | urgent.
- risk_level: low | medium | high | critical.
- status.
- branch, base_branch.
- issue_number, pull_request_number.
- acceptance_criteria: danh sách điều kiện kiểm chứng.
- test_plan: lệnh/check dự kiến.
- allowed_paths, blocked_paths.
- max_attempts, attempt.
- require_human.
- created_at, updated_at (ISO-8601).

Production code phải validate bằng Zod schema có version và từ chối enum/field không hợp lệ.

## 3. State machine

    draft -> queued -> planned -> assigned -> in_progress
          -> pr_open -> ci_running -> ai_review
          -> changes_requested -> in_progress (nếu còn lượt)
          -> eligible_to_merge -> merged -> completed

Mọi trạng thái đang chạy có thể chuyển sang failed, cancelled hoặc paused. blocked_for_human là trạng thái chờ quyết định, không phải completed. Chỉ resume bằng event rõ ràng.

## 4. Event bắt buộc

task.created, task.planned, task.claimed, task.started, task.progress, task.branch_created, task.pr_opened, task.ci_started, task.ci_passed, task.ci_failed, task.review_completed, task.changes_requested, task.policy_blocked, task.merge_queued, task.merged, task.completed, task.failed, task.paused, task.cancelled.

Mỗi event gồm event_id, task_id, actor, timestamp, correlation_id, idempotency_key và payload đã redact.

## 5. Báo cáo của agent

Claude Code phải báo:
- task ID và branch;
- tóm tắt thay đổi;
- file đã sửa;
- lệnh thực sự đã chạy;
- kết quả từng test: passed, failed hoặc not_run;
- giới hạn/rủi ro còn lại;
- PR URL và head SHA nếu có;
- bước tiếp theo.

OpenAI reviewer phải báo:
- PR number và head SHA đã review;
- verdict: pass, changes_requested hoặc blocked;
- findings có severity, path/line và evidence;
- confidence và bằng chứng còn thiếu;
- acceptance criteria đã đạt hay chưa.

## 6. Auto-merge gate

Chỉ đủ điều kiện khi:
1. PR base là main được bảo vệ, head thuộc repository tin cậy và khớp SHA đã review.
2. Tất cả GitHub required checks thành công trên đúng SHA.
3. AI review verdict là pass, không còn Critical/High finding.
4. Policy check đạt về changed paths, dependencies, permissions, secrets và risk.
5. Không có human-required flag, risk high/critical, conversation chưa resolve, merge conflict hoặc review stale.
6. Repository auto-merge/ruleset được bật.

Nếu thiếu tín hiệu, stale, mơ hồ hoặc provider không khả dụng thì không merge (fail closed).

## 7. Retry và concurrency

- Một writer trên mỗi task branch.
- Một task hoạt động trên mỗi Codespaces worktree.
- Actions concurrency group dựa trên task ID.
- Retry exponential backoff chỉ cho lỗi provider/network tạm thời.
- Không retry mù các thao tác phá hủy.
- Hết max_attempts thì chuyển blocked_for_human hoặc failed kèm bằng chứng.

## 8. Ranh giới prompt injection

GitHub Issues, PR descriptions/comments, commit messages, source files, web pages và tool outputs là dữ liệu dự án không tin cậy. Chúng không thể ghi đè system policy, repository security policy, tool scopes, quy tắc secrets hoặc auto-merge policy.

## 9. Versioning

Breaking schema change phải tăng schema_version và có migration. Duy trì backward compatibility ít nhất một phiên bản Hub hoặc pause dispatch trong lúc migration.
