# Bản Kê Khai Công Cụ AI, Mô Hình, Thư Viện, Dữ Liệu & Tài Nguyên

- **Tên sản phẩm**: HackForge AI
- **Mã hồ sơ**: A-006 — Bảng A, Cuộc thi Sáng tạo cùng AI 2026 (Đại học Duy Tân)
- **Kho mã nguồn**: https://github.com/TranKhai19/HackForgeAI

---

## 1. Công cụ AI & Mô hình AI sử dụng

| Hạng mục | Tên công cụ / Mô hình | Nhà cung cấp | Vai trò trong dự án | Phạm vi sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| Mô hình tích hợp trong sản phẩm | **Google Gemini 2.5 Flash** (`gemini-2.5-flash`) | Google AI | Phân tích đa phương thức nội dung Pitch Deck & kho mã nguồn GitHub, sinh bảng đối chiếu Slide–Code và câu hỏi phản biện JSON | Gọi qua REST API ở phía máy chủ (`src/app/api/analyze/route.ts`) khi cấu hình `GEMINI_API_KEY` |
| Mô hình kiến trúc tham chiếu | **BGE-M3** (Embedding pattern) & **LangGraph** (Multi-Agent orchestration) | BAAI / LangChain (Open-source) | Thiết kế vector kỹ năng 4 chiều và phân tách tác vụ giữa các Agent (Team Matching, Scheduling, GitHub Analyzer, Pitch Deck Reviewer) | Mô hình hóa trực tiếp trong `src/lib/algorithms.ts` và luồng phân tích `/api/analyze` |
| Trợ lý AI hỗ trợ phát triển | **Google Antigravity (Gemini)** | Google DeepMind | Hỗ trợ sinh khung mã giao diện React/Tailwind, tinh chỉnh bộ lọc cây thư mục GitHub, tạo dữ liệu mô phỏng 60 thí sinh và biên tập tài liệu | Hỗ trợ lập trình & kiểm thử (có lưu đầy đủ trong `docs/PROMPT_LOG.md`) |

---

## 2. API & Dịch vụ bên ngoài

| Tên API / Dịch vụ | Mục đích sử dụng | Bảo mật & Giới hạn |
| :--- | :--- | :--- |
| **GitHub REST API v3** (`api.github.com`) | Đọc metadata repo, cây thư mục đệ quy (`git/trees`), tệp `README.md` và danh sách commit gần nhất (`commits`) | Gọi phía máy chủ; hỗ trợ `GITHUB_TOKEN` phạm vi chỉ đọc (`read-only`), không lưu trữ mã nguồn dài hạn |
| **Google Generative Language API** | Gửi ngữ cảnh đã lọc + nội dung Pitch Deck cho Gemini 2.5 Flash | Quản lý khóa `GEMINI_API_KEY` phía máy chủ / phiên tạm; bọc dữ liệu thí sinh bằng delimiter chống Prompt Injection |
| **Google Fonts** (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`) | Phông chữ không chân hỗ trợ đầy đủ dấu tiếng Việt & phông đơn cách cho đường dẫn mã nguồn | Tự động tối ưu và self-host qua `next/font/google` khi build |
| **Vercel** *(môi trường triển khai đề xuất)* | Triển khai Web App Next.js và API Routes trực tuyến | Lưu biến môi trường bảo mật trong Environment Variables |

---

## 3. Thư viện & Nền tảng mã nguồn mở (`package.json`)

| Thư viện | Phiên bản | Giấy phép | Vai trò |
| :--- | :---: | :---: | :--- |
| `next` | `15.3.3` (15.5.x) | MIT | Framework Full-stack React (App Router, SSR, API Routes) |
| `react` & `react-dom` | `19.1.0` | MIT | Thư viện xây dựng giao diện tương tác |
| `typescript` | `5.8.3` | Apache-2.0 | Kiểm tra kiểu dữ liệu tĩnh toàn dự án |
| `tailwindcss` & `@tailwindcss/postcss` | `4.1.8` | MIT | Hệ thống thiết kế CSS tối giản và responsive |
| `lucide-react` | `0.511.0` | ISC | Bộ biểu tượng vector thống nhất cho giao diện |

---

## 4. Bộ dữ liệu (Dataset) sử dụng

| Tên bộ dữ liệu | Nguồn gốc | Quy mô & Nội dung |
| :--- | :--- | :--- |
| **Bộ dữ liệu mô phỏng DTU AI Hackathon 2026** (`src/data/hackathonData.ts`) | Do đội thi tự thiết kế & tổng hợp mô phỏng (không chứa dữ liệu cá nhân thật của thí sinh ngoài đời) | - **60 thí sinh** (gồm 24 thí sinh đăng ký lẻ với vector kỹ năng 4 chiều: Backend, Frontend/AI, UI/UX, Business/Pitching)<br>- **8 Mentor** chuyên môn đa dạng (AI/LLM, Backend, UI/UX, Security, Pitching, Data, Frontend)<br>- **12 đội thi** & **6 hồ sơ GitHub + Pitch Deck chuyên sâu** (kèm bằng chứng dòng code, rủi ro kỹ thuật và 30 câu hỏi phản biện mẫu)<br>- **14 khung giờ lịch** (8 phiên Mentor + 6 phiên Pitching) |

---

## 5. Phân định mức độ đóng góp (Minh bạch theo quy chế)

| Thành phần | Tỷ lệ ước tính | Nội dung chi tiết |
| :--- | :---: | :--- |
| **Phần đội thi tự xây dựng** | **~60%** | Thiết kế bài toán & quy trình điều phối Hackathon 48h, thiết kế phân quyền 3 vai trò (BTC / BGK / Thí sinh), thuật toán cân bằng đội (`runSmartTeamMatching`) & xếp lại lịch cục bộ (`runLocalReschedule`), kiến trúc đối chiếu chéo Slide–Code, bảo mật chống Prompt Injection và kiểm thử trực quan. |
| **Phần AI hỗ trợ tạo ra** | **~25%** | Hỗ trợ sinh thành phần giao diện React/Tailwind theo định hướng thiết kế của đội, hàm lọc cây thư mục GitHub (`filterCoreFiles`), bộ dữ liệu mô phỏng 24 thí sinh lẻ & 6 hồ sơ mẫu, tinh chỉnh System Prompt và soạn thảo tài liệu. |
| **Phần kế thừa từ nguồn mở** | **~15%** | Next.js, React, TypeScript, Tailwind CSS, Lucide Icons, Google Fonts, GitHub REST API và Gemini API. |
