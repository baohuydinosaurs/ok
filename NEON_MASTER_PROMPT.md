# NEON CODE ACADEMY — MASTER PROJECT SPECIFICATION

**Phiên bản:** 1.0  
**Mục đích:** Tài liệu yêu cầu tổng thể dành cho Claude Code trong repository Claude Code Game Studios.  
**Ngôn ngữ giao diện và nội dung:** Tiếng Việt là mặc định; giữ nguyên thuật ngữ kỹ thuật tiếng Anh khi cần.

---

## 0. Chỉ thị bắt buộc cho Claude Code

Bạn đang làm việc trong repository cá nhân `baohuydinosaurs/ok`. Trước khi sửa bất kỳ thứ gì:

1. Đọc `CLAUDE.md`, README, cấu hình Game Studios, tài liệu Web Engine, coding standards, rules, skills và workflow liên quan.
2. Kiểm tra Git status, branch, các thay đổi chưa commit, cấu trúc thư mục, scaffold và dependencies hiện có.
3. Xác minh repository này có phải bản clone của Claude Code Game Studios hay đã có mã nguồn ứng dụng. Không giả định.
4. Chọn Web Engine nếu phù hợp; tuân thủ chính xác workflow và cấu hình của framework hiện tại.
5. Không xóa, ghi đè hoặc di chuyển file người dùng nếu chưa kiểm tra và xin phép khi có nguy cơ mất dữ liệu.
6. Không cài dependencies lớn, tải model nặng, gọi dịch vụ trả phí hoặc yêu cầu API key mà không thông báo trước.
7. Không tạo nút giả, tính năng giả, dữ liệu giả được mô tả như dữ liệu thật hoặc tuyên bố đã kiểm thử khi chưa chạy kiểm thử.
8. Chia công việc thành các giai đoạn nhỏ, có thể tiếp tục sau khi phiên Claude hoặc tab trình duyệt bị ngắt.
9. Sau mỗi giai đoạn, cập nhật `docs/NEON_PROGRESS.md` với trạng thái, file thay đổi, lệnh đã chạy, kết quả kiểm tra, lỗi còn lại và bước kế tiếp.
10. Tạo `docs/NEON_ARCHITECTURE.md` để ghi kiến trúc, luồng dữ liệu và các quyết định kỹ thuật.
11. Nếu thiếu thông tin không thiết yếu, tự chọn phương án hợp lý và ghi lại giả định. Chỉ hỏi khi quyết định ảnh hưởng lớn đến dữ liệu, chi phí hoặc kiến trúc.
12. Không chỉ lập kế hoạch rồi dừng: sau khi kiểm tra và xác định cách triển khai an toàn, bắt đầu thực hiện.

**Lưu ý:** Tài liệu này là đặc tả mục tiêu dài hạn. Không cố nhồi toàn bộ sản phẩm vào một lần làm việc. Xây từng module hoàn chỉnh, kiểm thử được và tích hợp tuần tự.

---

## 1. Tầm nhìn sản phẩm

Xây dựng **NEON CODE ACADEMY**, một nền tảng học lập trình tương tác cao cấp, kết hợp:
- Khóa học có cấu trúc, lộ trình và nội dung sư phạm chất lượng.
- Sáu giáo viên ảo có hồ sơ, chuyên môn và phong cách giảng dạy riêng.
- Trình soạn thảo HTML/CSS/JavaScript và chạy thử trực tiếp trong sandbox.
- Bài tập, quiz, đánh giá, mini-game và mô phỏng.
- Mind map, flowchart và trực quan hóa khái niệm.
- Trợ giảng hướng dẫn giải thích lại, phân tích code và xử lý lỗi.
- Lịch học, tiến độ, thành tựu và lưu trữ kết quả.
- Giao diện công nghệ tương lai với Liquid Glass, neon, chiều sâu, ánh sáng và animation phong phú.

Đây phải là ứng dụng web sử dụng được, không phải landing page hoặc prototype chỉ có hình thức. Chất lượng hình ảnh rất quan trọng nhưng không được hy sinh khả năng đọc, thao tác, ổn định, bảo mật và nội dung.

## 2. Công nghệ và kiến trúc

### 2.1. Stack
Đánh giá scaffold và phiên bản hiện có trước khi chọn. Ưu tiên TypeScript, Vite và framework giao diện tương thích với Web Engine. React có thể được chọn nếu phù hợp. Dùng Vitest cho unit/integration test và Playwright cho browser test khi khả thi.

Chọn công nghệ đồ họa theo mục đích:
- CSS/SVG cho giao diện, transition và hiệu ứng nhẹ.
- Canvas 2D cho particle và visualization 2D.
- Three.js/WebGL cho cảnh 3D và shader.
- PixiJS cho đồ họa 2D phức tạp.
- Phaser chỉ khi mini-game thực sự cần game loop, collision hoặc input chuyên biệt.

Không cài mọi thư viện cùng lúc. Không nâng cấp hàng loạt dependencies khi chưa có lý do. Kiểm tra tương thích với Node và scaffold.

### 2.2. Module
Tách các phần hợp lý: app/routing, components, design-system, features, graphics, animation, content, data, services, types, utils và tests. Tuân theo convention hiện có của repository, không áp đặt cấu trúc gây xung đột.

### 2.3. Dữ liệu
Thiết kế kiểu dữ liệu rõ ràng cho UserProfile, Teacher, Course, Module, Lesson, Exercise, Quiz, Assessment, Enrollment, Progress, StudySession, ScheduleItem, Achievement, Notification, VoiceProfile, UserPreferences và SavedCodeProject.

Mỗi thực thể có ID ổn định. Nội dung khóa học tách khỏi UI. Giai đoạn đầu có thể dùng IndexedDB/localStorage phù hợp; tạo abstraction để thay bằng backend/database về sau. Không lưu secret hoặc API key trong frontend.

---

## 3. Giao diện ngang — ưu tiên cao nhất

### 3.1. Landscape-first
Thiết kế trước cho màn hình ngang:
- Desktop/laptop: tận dụng chiều rộng và chiều cao.
- Tablet: bố cục ngang linh hoạt.
- Điện thoại: ưu tiên trải nghiệm ngang.

Khi điện thoại đang cầm dọc, hướng dẫn người dùng xoay máy hoặc cung cấp fallback portrait có thể thao tác. **Không giả định website có thể ép xoay màn hình trên mọi trình duyệt Android.** Screen Orientation API có giới hạn; không tạo giao diện xoay giả khiến nội dung bị cắt hoặc không chạm được.

Xử lý safe area, thanh địa chỉ mobile, bàn phím ảo, viewport động, cuộn bên trong panel và vùng cảm ứng. Không để trang tràn ngang ngoài ý muốn.

### 3.2. Bố cục ba vùng
- **Trái:** điều hướng, thư viện khóa học, lộ trình, lịch và mục yêu thích.
- **Giữa:** bài học, code editor, nội dung tương tác, sơ đồ và bài tập.
- **Phải:** giáo viên, trợ giảng, tiến độ, ghi chú và công cụ theo ngữ cảnh.

Cho phép thu gọn/mở panel, thay đổi kích thước nếu phù hợp, ẩn panel phụ, chuyển tab và giữ trạng thái điều hướng. Tránh dashboard thông thường với các card xếp dọc đơn điệu.

### 3.3. Các khu vực ứng dụng
Welcome/onboarding; Dashboard; Learning Center; Course Library; Course Detail; Lesson Viewer; Code Playground; Exercise Center; Quiz Center; Assessment Center; Tutor; Teacher Center; Roadmap; Calendar; Progress; Achievements; Profile; Settings; Notifications; Help.

Mỗi khu vực phải có mục đích, điều hướng, dữ liệu và trạng thái loading/empty/error phù hợp. Không tạo trang rỗng chỉ để đủ menu.

---

## 4. Design System — Neon / Liquid Glass

### 4.1. Art direction
Phong cách: futuristic technology laboratory, premium Liquid Glass, neon cyberpunk có kiểm soát, holographic interface, cinematic lighting, digital space và chiều sâu không gian. Tạo bản sắc riêng, không sao chép trực tiếp thương hiệu khác.

### 4.2. Design tokens
Tạo tokens cho background layers, surface levels, primary/secondary/accent colors, semantic colors, typography, spacing, radius, borders, shadows, glow, blur, z-index, motion duration và easing. Dùng CSS variables hoặc hệ thống tương đương. Đảm bảo độ tương phản và khả năng đọc.

### 4.3. Liquid Glass
Tạo nhiều cấp vật liệu: clear glass, frosted glass, reflective glass, gradient glass, holographic glass và illuminated edges. Có thể dùng backdrop blur, gradient overlay, specular highlight, edge lighting, subtle refraction/distortion, moving reflection và surface shimmer.

Dùng CSS/SVG/WebGL theo khả năng. Không gọi một panel bán trong suốt đơn giản là hiệu ứng refraction thật. Nếu trình duyệt không hỗ trợ, cung cấp fallback đẹp và ghi rõ giới hạn.

### 4.4. Neon / ánh sáng
Neon border, soft glow, pulsing accent, gradient illumination, light streak, ambient light, bloom ở nơi phù hợp, RGB split/glitch có chủ đích. Không làm mọi chữ và viền phát sáng quá mạnh.

---

## 5. Hệ thống animation, đồ họa và shader

Đây là hạng mục trọng tâm. Xây dựng hệ thống animation thống nhất, có thể tái sử dụng, không chỉ thêm hiệu ứng rời rạc.

### 5.1. Motion system
Tạo motion tokens và presets cho micro/short/medium/long duration; easing; spring-like motion; entrance/exit; stagger; hover/press/focus; loading/progress; modal; tab; sidebar và page transitions. Tránh nhấp nháy, layout shift và chuyển động không có chủ đích.

### 5.2. UI animation
Sidebar open/close, tab transition, modal, dropdown, tooltip, button hover/press, course entrance, progress ring/bar, notification, achievement, lesson completion, teacher panel, code run/result, quiz feedback và navigation.

### 5.3. Particle system
Tạo module cấu hình được số lượng, kích thước, tốc độ, màu, độ sáng, tuổi thọ, vùng hoạt động và tương tác chuột/chạm. Các loại: floating dust, glowing particles, sparkles, fireflies, energy motes, light trails, burst, attraction/repulsion và particle morphing khi phù hợp. Không tạo hàng chục nghìn DOM nodes; dùng Canvas/WebGL cho số lượng lớn.

### 5.4. Holographic / digital
Scanlines, digital grid, data streams, glitch, chromatic aberration, RGB split, noise, holographic projection, distortion, ripple, dissolve và wave. Không làm văn bản khó đọc hoặc gây khó chịu.

### 5.5. 3D / parallax
Dùng Three.js/WebGL khi tạo giá trị thực: floating 3D objects, interactive learning models, depth layers, camera movement, perspective, 3D tilt, procedural environment và shader-based surface. Không tạo scene 3D nặng ở mọi trang. Dispose geometry/material/texture/renderer đúng cách.

### 5.6. Shader
Có thể dùng procedural gradient, noise, distortion, Fresnel, holographic, ripple/wave, glow, dissolve và particle shader. Mỗi shader cần mục đích, tham số cấu hình, fallback khi WebGL không khả dụng, xử lý resize, cleanup và kiểm thử phù hợp.

### 5.7. Background
Tạo các lớp digital space, neon grid, moving gradients, data streams, particles, geometric structures, ambient lighting và depth/parallax. Nền không được cạnh tranh với nội dung. Có thể đổi theme theo khóa học hoặc chế độ học.

### 5.8. Animation giáo viên
Trạng thái nhân vật: idle, speaking, thinking, listening, explaining, celebrating và help/error. Có thể dùng avatar 2D/3D. Không tuyên bố lip-sync nếu chỉ dùng animation miệng lặp; nếu đồng bộ, dùng dữ liệu âm thanh thực tế khi khả thi.

### 5.9. Độ tin cậy đồ họa
Dùng requestAnimationFrame đúng cách; dừng animation khi tab ẩn hoặc component unmount; tạm dừng scene ngoài viewport; giới hạn pixel ratio; giảm chất lượng trên thiết bị yếu; tránh nhiều WebGL context; dispose tài nguyên GPU; hủy listener/observer/timer; hỗ trợ prefers-reduced-motion. Có mức chất lượng Auto / High / Balanced / Reduced và tùy chọn tắt nền/âm thanh. Hiệu ứng không được chặn thao tác.

---

## 6. Hệ thống khóa học HTML

### 6.1. Mục tiêu quy mô
Mục tiêu thư viện:
- 150 khóa học HTML.
- 3 cấp độ: cơ bản, trung cấp, nâng cao.
- 50 khóa học mỗi cấp.
- Mỗi cấp có 5 giáo viên.
- Mỗi giáo viên phụ trách 10 khóa.
- Tổng 15 phân công giáo viên và 150 khóa.

Không tạo 150 bản sao chỉ khác tên. Mỗi khóa phải có mục tiêu, phạm vi, nội dung và bài thực hành riêng. Nếu chưa thể biên soạn đủ 150 khóa trong một giai đoạn, hãy xây taxonomy, kế hoạch nội dung và hoàn thiện từng nhóm có chất lượng; tuyệt đối không tạo nội dung rỗng để đạt số lượng.

### 6.2. Metadata khóa học
ID/slug, tên, mô tả, cấp độ, mục tiêu, điều kiện tiên quyết, giáo viên, thời lượng ước tính, modules, lessons, exercises, quizzes, final assessment, trạng thái và tiến độ.

### 6.3. Cấu trúc bài học
Mỗi bài nên có:
1. Mục tiêu.
2. Giới thiệu.
3. Giải thích khái niệm.
4. Ví dụ trực quan.
5. Code mẫu.
6. Phân tích từng phần.
7. Sơ đồ/mô hình.
8. Bài tập có hướng dẫn.
9. Bài tập tự làm.
10. Câu hỏi kiểm tra.
11. Giải thích đáp án.
12. Tóm tắt.
13. Kiểm tra mức độ hiểu.
14. Liên kết bài tiếp theo.

Nội dung phải chính xác, không giải thích sai hoặc dùng ví dụ lỗi thời.

---

## 7. Sáu giáo viên ảo

Sử dụng các nhân vật hư cấu do dự án tạo ra; không mô tả họ như người thật hoặc chuyên gia có chứng chỉ thật:

1. **Nguyễn Minh Khang** — nam; khoa học máy tính và thuật toán.
2. **Trần An Nhiên** — nữ; phát triển web, HTML/CSS.
3. **Lê Quốc Bảo** — nam; Python, AI và tư duy lập trình.
4. **Phạm Thu Hà** — nữ; an ninh mạng và thực hành an toàn.
5. **Đỗ Thành Nam** — nam; Cloud và mạng máy tính.
6. **Vũ Khánh Linh** — nữ; phát triển game và đồ họa tương tác.

Mỗi hồ sơ gồm avatar/nhân vật riêng, giới thiệu, chuyên môn, phong cách giải thích, khóa học phụ trách, cách xưng hô, mẫu phản hồi sư phạm, voice profile nếu đã tích hợp thật và trạng thái hiện tại. Tất cả phải kiên nhẫn, chính xác, khích lệ và không chê bai người học.

---

## 8. Giọng nói và TTS tiếng Việt

Mục tiêu là sáu giọng giáo viên khác nhau, tự nhiên, rõ ràng; có tốc độ, âm lượng, pause/resume, đọc bài giảng, xử lý thuật ngữ/code và transcript khi khả thi.

Ưu tiên TTS mã nguồn mở/local, không phụ thuộc API đám mây trả phí. Có thể nghiên cứu VieNeu-TTS và các lựa chọn tiếng Việt khác. Trước khi tích hợp phải kiểm tra license, chất lượng tiếng Việt, kích thước model, RAM/CPU/GPU, hệ điều hành, khả năng chạy trên Codespaces/Android và cách phân phối.

Tạo abstraction `VoiceProvider` để thay backend. Không tự bịa voice ID, tên người đọc hoặc thông số. Không tải model lớn hoặc chạy tác vụ nặng khi chưa đánh giá dung lượng và được người dùng đồng ý. Nếu TTS chưa chạy thật, hiển thị “chưa cấu hình”, không phát âm thanh giả.

Chỉ dùng bản ghi/nhân bản giọng người thật khi có quyền và sự đồng ý phù hợp. Có thể dùng giọng tổng hợp hợp pháp, không gán cho người thật.

---

## 9. Trợ giảng và phương pháp sư phạm

### 9.1. Chức năng
Giải thích khái niệm; trả lời trong phạm vi nội dung; phân tích code; tìm lỗi cú pháp/logic; đưa giả thuyết nguyên nhân; đề xuất phép thử; hướng dẫn sửa; giải thích vì sao; đưa ví dụ tương tự; điều chỉnh độ khó; tạo câu hỏi kiểm tra.

### 9.2. Khi học viên chưa hiểu
1. Xác định điểm đang vướng.
2. Giải thích lại bằng cách khác, không lặp nguyên văn.
3. Dùng ví dụ đơn giản hơn.
4. Minh họa bằng sơ đồ hoặc code chạy được.
5. Chia vấn đề thành bước nhỏ.
6. Đưa bài tập ngắn.
7. Kiểm tra lại.
8. Hỏi: **“Bạn đã hiểu bài chưa?”**
9. Nếu chưa, thử cách giải thích khác.

### 9.3. Chẩn đoán lỗi
Thu thập thông báo và đoạn code liên quan; phân loại cú pháp/runtime/logic/môi trường/dependency/network; nêu giả thuyết có căn cứ; đề xuất phép thử nhỏ nhất; chỉ ra cách sửa; chạy lại kiểm tra nếu có thể; báo kết quả thật. Không tuyên bố sửa thành công nếu chưa chạy lại.

### 9.4. AI thật và fallback
Tạo interface để tích hợp AI provider về sau. Không nhúng secret vào client. Nếu chưa có AI backend, dùng nội dung có cấu trúc và rule-based fallback, ghi rõ giới hạn. Không mô tả fallback như AI toàn năng.

---

## 10. Code Editor và Playground

Tạo HTML/CSS/JavaScript editor, syntax highlighting, line numbers, indentation, live preview, console, error panel, Run, Reset, Save, Load Example, Copy và export khi phù hợp. Đánh giá CodeMirror hoặc Monaco dựa trên bundle size và trải nghiệm mobile.

### Sandbox
Không chạy code người dùng tùy tiện trong context chính. Ưu tiên iframe sandbox với chính sách tối thiểu; kiểm soát postMessage, nguồn gửi, quyền và tài nguyên. Không cấp quyền không cần thiết.

### Hỗ trợ học
So sánh code trước/sau; highlight dòng đang giải thích; chạy ví dụ; quan sát DOM; xem console; đưa gợi ý trước khi tiết lộ đáp án; lưu bài làm local.

---

## 11. Sơ đồ và trực quan hóa

Tạo interactive mind maps, flowcharts, architecture diagrams, concept maps, data-flow diagrams, DOM tree, HTML structure, CSS box model, JavaScript execution flow, network request flow, event propagation, responsive layout visualization và timeline.

Hỗ trợ zoom, pan/drag, chọn node, mở mô tả, highlight quan hệ, reset view và keyboard navigation khi phù hợp. Sơ đồ phải giúp hiểu khái niệm, không chỉ trang trí.

---

## 12. Mini-game và mô phỏng

Các thể loại: code puzzle, debugging challenge, HTML element matching, CSS layout challenge, DOM exploration, logic challenge, algorithm visualization, timed coding challenge, memory game và interactive simulations.

Mỗi trò chơi cần luật, mục tiêu, điều kiện thắng/thua, trạng thái, hướng dẫn, phản hồi, chấm điểm, chơi lại và liên kết với kiến thức bài học. Không tạo gameplay giả chỉ gồm nút bấm.

---

## 13. Lịch học, tiến độ và thành tựu

Có kế hoạch ngày/tuần/tháng; thời lượng dự kiến; mục tiêu; nhắc nhở trong ứng dụng; lịch sử phiên học; tiến độ bài/khóa; chuỗi ngày học; thành tựu; đánh giá; gợi ý bài tiếp theo.

Khi bỏ lỡ lịch, đề xuất lịch điều chỉnh mà không trừng phạt hoặc làm người học nản. Phân biệt đã học/đang học/chưa học/cần ôn tập. Không tuyên bố có thông báo nền nếu chưa cấu hình service worker, permission và cơ chế thực tế.

Có thể xây XP, cấp độ, huy hiệu và mốc hoàn thành. Animation thành tựu không làm gián đoạn bài học và có thể giảm/tắt.

---

## 14. Âm thanh

Có thể có UI sounds, button sounds, notification, achievement, ambient sound tùy chọn và voice narration. Không tự phát âm thanh lớn khi mở trang; tuân thủ browser autoplay policy; có mute tổng và điều khiển âm lượng; dừng âm thanh đúng lúc; chỉ dùng tài nguyên có quyền sử dụng.

---

## 15. Settings và khả năng tiếp cận

Cài đặt theme, hiệu ứng nền, chất lượng đồ họa, reduced motion, âm thanh, tốc độ đọc, cỡ chữ, tương phản, bố cục và ngôn ngữ nếu hỗ trợ.

Tuân thủ semantic HTML, keyboard navigation, visible focus, ARIA khi cần, color contrast, không truyền đạt trạng thái chỉ bằng màu, reduced motion và zoom/text scaling hợp lý.

---

## 16. Bảo mật và quyền riêng tư

Không đưa secret/API key vào frontend hoặc repository. Sandbox code người học. Validate input. Kiểm soát URL và tài nguyên nhúng. Không tải script không rõ nguồn. Không thu thập telemetry tùy tiện. Không gửi dữ liệu học tập ra dịch vụ ngoài nếu chưa cấu hình và thông báo phù hợp.

---

## 17. Kiểm thử và nghiệm thu

### 17.1. Chức năng
Kiểm tra app startup, routing, sidebar, tabs, modal, forms, course list/detail, lesson flow, progress persistence, quiz scoring, exercise feedback, editor, sandbox preview, teacher panel, tutor fallback, voice controls, calendar, settings, achievements và data persistence.

### 17.2. Giao diện
Kiểm tra điện thoại portrait/landscape, tablet, laptop, desktop, nội dung dài, text scaling, keyboard ảo, safe areas, overflow, scroll behavior và touch targets.

### 17.3. Đồ họa
Kiểm tra animation, resize Canvas/WebGL, context loss/fallback, cleanup tài nguyên, reduced motion, pause khi tab ẩn, memory leak và việc hiệu ứng có che/chặn thao tác hay không.

### 17.4. Kỹ thuật
Chạy các lệnh phù hợp: install, typecheck, lint, unit tests, build và Playwright/e2e nếu môi trường cho phép. Không ghi “pass” nếu chưa chạy. Ghi rõ lệnh, kết quả và giới hạn.

### 17.5. Definition of Done
Module chỉ hoàn thành khi có UI, logic, dữ liệu hợp lệ, loading/empty/error state khi cần, responsive, test phù hợp, không có lỗi console nghiêm trọng và có ghi chú tiến độ.

---

## 18. Lộ trình triển khai

### Phase A — Discovery & Foundation
Đọc repository; xác định Web Engine; kiểm tra scaffold; chọn kiến trúc; thiết lập app shell, routing, types, design tokens và responsive landscape layout.  
**Kết quả:** ứng dụng khởi chạy ổn định với bố cục ba vùng.

### Phase B — Visual Experience
Liquid Glass, neon lighting, motion system, particle background, holographic effects, shader/3D có chọn lọc, quality settings và reduced motion.  
**Kết quả:** giao diện có bản sắc, hiệu ứng hoạt động và fallback.

### Phase C — Learning Platform
Dashboard, Course Library, Course Detail, Lesson Viewer, course data, roadmap, calendar và progress persistence.  
**Kết quả:** chọn khóa, học bài và lưu tiến độ được.

### Phase D — Teaching Experience
Sáu giáo viên, teacher profiles, tutor workflow, explain-again, debugging guidance, Voice Provider và TTS nếu đã kiểm chứng.  
**Kết quả:** trải nghiệm dạy học thực tế trong phạm vi đã triển khai.

### Phase E — Practice Tools
Code editor, sandbox preview, exercises, quizzes, assessments, mind maps, visualizations và mini-games.  
**Kết quả:** người học thực hành và nhận phản hồi.

### Phase F — Polish & QA
Responsive/accessibility/animation/performance/security audit, tests, bug fixes và documentation.  
**Kết quả:** bản phát hành có thể sử dụng, giới hạn được ghi rõ.

### Phase G — Content Expansion
Mở rộng thư viện đến mục tiêu 150 khóa; kiểm tra trùng lặp và độ chính xác; phân công giáo viên; bổ sung bài tập, quiz và sơ đồ.  
**Kết quả:** thư viện nội dung có cấu trúc và chất lượng.

---

## 19. Duy trì tiến độ qua các phiên

Tạo và cập nhật `docs/NEON_PROGRESS.md` gồm:
- Current phase/task.
- Completed tasks.
- Files created/modified.
- Commands executed.
- Test results.
- Known issues.
- Decisions/assumptions.
- Next exact steps.

Tạo `docs/NEON_ARCHITECTURE.md` ghi kiến trúc, module, luồng dữ liệu và quyết định kỹ thuật.

Khi bắt đầu phiên mới: đọc progress, kiểm tra Git status và ứng dụng, tiếp tục đúng bước còn dang dở; không lặp lại công việc đã hoàn thành nếu không cần.

---

## 20. Nhiệm vụ bắt đầu

1. Kiểm tra repository, tài liệu, trạng thái Git và scaffold thực tế.
2. Xác định chính xác cách cấu hình Web Engine theo phiên bản Game Studios trong repository.
3. Kiểm tra runtime và dependencies.
4. Đề xuất kiến trúc NEON, công nghệ và lý do.
5. Tạo kế hoạch triển khai nhiều giai đoạn và tài liệu tiến độ.
6. Bắt đầu Phase A sau khi xác định phạm vi an toàn.
7. Chạy ứng dụng, kiểm tra và sửa lỗi.
8. Cập nhật `docs/NEON_PROGRESS.md` và `docs/NEON_ARCHITECTURE.md`.
9. Báo cáo trung thực phần hoàn thành, phần còn thiếu, test đã chạy và bước tiếp theo.

Không chỉ trả lời bằng kế hoạch: hãy bắt đầu thực hiện trong repository sau khi kiểm tra. Nếu có thao tác có nguy cơ xóa/ghi đè dữ liệu hoặc phát sinh chi phí, dừng lại và xin xác nhận.

## 21. Tiêu chuẩn sản phẩm cuối cùng

NEON CODE ACADEMY phải có:
- Landscape-first UI, bố cục ba vùng thích ứng.
- Liquid Glass/Neon có chiều sâu và bản sắc.
- Animation phong phú, có hệ thống.
- Shader, particle, 3D và ánh sáng ở nơi hữu ích.
- Sáu giáo viên ảo với chuyên môn/phong cách riêng.
- Nội dung khóa học thật, không trùng lặp.
- Code editor và preview sandbox.
- Sơ đồ, mini-game và mô phỏng tương tác.
- Tiến độ, lịch học và persistence.
- Trợ giảng trung thực về năng lực.
- Khả năng mở rộng backend, AI và TTS.
- Kiểm thử và tài liệu tiến độ.

**Hãy xây dựng NEON CODE ACADEMY như một sản phẩm giáo dục công nghệ cao cấp, không phải một bản demo trang trí.**
