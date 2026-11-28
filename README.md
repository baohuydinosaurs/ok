# NEON CODE ACADEMY

Repository chính cho dự án NEON CODE ACADEMY và NEON AI Collaboration Hub.

## Bắt đầu

1. Đọc [Master Project Specification](./NEON_MASTER_PROMPT.md).
2. Đọc [Repository Instructions](./CLAUDE.md) trước khi giao việc cho Claude Code.
3. Xem [Architecture](./docs/NEON_ARCHITECTURE.md) và [Progress Tracker](./docs/NEON_PROGRESS.md).
4. Xem [AI Collaboration Hub Plan](./docs/AI_COLLABORATION_HUB_PLAN.md) và [AI Task Protocol](./docs/AI_TASK_PROTOCOL.md).

## Thành phần

- `apps/neon-academy/`: ứng dụng học lập trình (sẽ được scaffold sau khi đánh giá engine/framework).
- `services/ai-hub/`: dịch vụ điều phối AI độc lập.
- `.github/workflows/ci.yml`: kiểm tra tính toàn vẹn tài liệu và chạy các npm scripts có sẵn khi dự án Node được khởi tạo.

## Trạng thái

Repository đang ở giai đoạn nền tảng. CI hiện tại chưa chứng minh ứng dụng có thể build; chưa có app scaffold hoặc AI Hub runtime. Xem [Progress Tracker](./docs/NEON_PROGRESS.md) để biết trạng thái kiểm chứng mới nhất.

## Nguyên tắc an toàn

- Không commit API keys, tokens hoặc credentials.
- Không push vào upstream `Donchitos/Claude-Code-Game-Studios`.
- Phát triển tính năng trên branch riêng và dùng Pull Request.
- Không tự bật auto-merge trước khi required checks và policy được kiểm thử.
