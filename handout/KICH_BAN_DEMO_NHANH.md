# Kịch bản Quay Video Demo Hệ thống — HackForge AI

- **Phong cách tham chiếu**: `Video_Demo_VolunteerPulse.mp4` (ngắn gọn, trực diện vào giao diện thật, thao tác mượt theo từng tab, giọng đọc nữ tiếng Việt `vi-VN-HoaiMyNeural`, không lan man).
- **Thời lượng mục tiêu**: **~02 phút 00 giây** (120 giây).
- **Độ phân giải**: `1920x1080` (Full HD), 30fps, zoom trình duyệt 100%.
- **Script tự động hóa đi kèm**:
  - Tạo giọng đọc TTS: [`scripts/generate_demo_voice.py`](../scripts/generate_demo_voice.py)
  - Quay màn hình tự động & ghép audio: [`scripts/record_demo.mjs`](../scripts/record_demo.mjs)

---

## Bảng phân cảnh chi tiết (Storyboard & Lời thoại)

| Cảnh | Thời gian | Màn hình & Thao tác trên UI | Lời thoại (Voiceover — `vi-VN-HoaiMyNeural`) |
| :---: | :---: | :--- | :--- |
| **01** | `00:00 – 00:13` | Mở trang chủ `http://localhost:3000`. Di chuột vào thẻ **Đối chiếu Slide & GitHub** ở Hero, bấm chuyển giữa **FinPulse VN** và **MediTriage AI**, sau đó bấm **Mở ứng dụng điều phối**. | "Khi mở HackForge AI, người dùng thấy ngay tổng quan nền tảng điều phối Hackathon và trợ lý phản biện Ban Giám khảo. Bấm Mở ứng dụng điều phối để vào không gian làm việc." |
| **02** | `00:13 – 00:26` | Trang `/workspace` (mặc định vai trò **Ban Tổ chức — Khải Trần Duy**, tab **Bảng điều phối**). Cuộn nhẹ qua 4 thẻ KPI (60 thí sinh, 12 đội thi, 8 Mentor) và bảng tiến độ nộp GitHub / Pitch Deck. | "Hệ thống phân tách rõ ba vai trò: Ban Tổ chức, Ban Giám khảo và Thí sinh. Ở vai trò Ban Tổ chức, bảng điều phối hiển thị trực tiếp tiến độ 60 thí sinh, 12 đội thi và tình trạng nộp GitHub, Pitch Deck của từng đội." |
| **03** | `00:26 – 00:43` | Bấm tab **Ghép đội AI** ở menu trái. Bấm nút **Ghép 24 thí sinh lẻ**. Chờ kết quả hiện 6 thẻ đội với điểm cân bằng % và 4 thanh kỹ năng (`BE`, `AI/FE`, `UI/UX`, `Biz`). Cuộn nhẹ xem danh sách đội. | "Sang mục Ghép đội AI, chỉ cần bấm Ghép 24 thí sinh lẻ, thuật toán phân cụm cân bằng kỹ năng tự động chia thành 6 đội hoàn chỉnh trong chưa đầy một giây, đảm bảo mỗi đội đủ 4 vai trò Backend, Frontend AI, UI UX và Business." |
| **04** | `00:43 – 01:02` | Bấm tab **Điều phối lịch**. Bấm nút **Mô phỏng Mentor đổi giờ** (thẻ `T-04 FinPulse VN` lúc `09:30–10:00` chuyển màu hổ phách báo xung đột). Sau đó bấm **Xếp lại lịch cục bộ** (thẻ `T-04` tự chuyển sang `11:00–11:30` màu xanh). Bấm nhanh tab **Lịch Pitching (6 phiên)**. | "Tại mục Điều phối lịch, lưới khung giờ hiển thị trực quan lịch 8 Mentor và phòng Pitching. Khi Mentor báo bận đột xuất lúc 9 giờ 30, bấm Xếp lại lịch cục bộ, hệ thống tự chuyển riêng đội T-04 sang khung trống 11 giờ mà không làm xáo trộn các đội khác." |
| **05** | `01:02 – 01:22` | Trên thanh header góc phải, bấm chuyển vai trò sang **BGK & Mentor** (`TS. Nguyễn Đức Mẫn`). Giao diện tự mở **AI Judge Copilot**, chọn đội **T-04 FinPulse VN**. Xem tab **Đối chiếu Slide – Code** (lỗi chênh lệch Slide 6 vs `api/fraud_engine.py`), bấm sang **Tóm tắt & Rủi ro**, rồi bấm sang **Câu hỏi & Chấm điểm**. | "Chuyển sang vai trò Ban Giám khảo và Mentor, AI Judge Copilot tự động đối chiếu từng tuyên bố trên Pitch Deck với mã nguồn GitHub, chỉ rõ điểm chênh lệch tới từng dòng code. Ban Giám khảo xem nhanh phiếu tóm tắt một trang, danh sách rủi ro và câu hỏi phản biện chuyên sâu." |
| **06** | `01:22 – 01:40` | Trong tab **Câu hỏi & Chấm điểm**: tích chọn 2 câu hỏi đã hỏi, kéo nhẹ thanh trượt điểm, bấm **Lưu điểm**. Sau đó bấm nút **Quét GitHub Repo thật** ở góc phải để mở hộp thoại quét trực tiếp GitHub REST API + Gemini, rồi đóng hộp thoại. | "Giám khảo có thể đánh dấu câu hỏi đã dùng, chấm điểm trực tiếp theo trọng số và bấm Quét GitHub Repo thật để phân tích bất kỳ kho mã nguồn công khai nào thông qua GitHub API và Gemini." |
| **07** | `01:40 – 02:00` | Bấm chuyển vai trò sang **Thí sinh** (`Nguyễn Minh Khôi · Đội T-04`). Xem **Không gian đội T-04** (phản hồi sớm, bảo vệ RLS). Bấm **Lịch của đội** và bấm thử **Đặt lịch khung này** với một Mentor còn trống. | "Cuối cùng ở vai trò Thí sinh, theo cơ chế bảo mật RLS, mỗi đội chỉ thấy bài nộp, phản hồi sớm và lịch trình của riêng mình, hoàn toàn không xem được mã nguồn đội khác hay điểm chấm, đồng thời có thể tự đặt thêm khung giờ trống với Mentor." |

---

## Hướng dẫn chạy nhanh để xuất Audio & Video Demo

### Bước 1: Cài đặt thư viện tạo giọng đọc (`edge-tts`)
```bash
pip3 install edge-tts
```

### Bước 2: Sinh file giọng đọc tiếng Việt (`vi-VN-HoaiMyNeural`)
```bash
python3 scripts/generate_demo_voice.py
```
Kết quả lưu tại `demo_output/audio/` gồm từng file cảnh `scene_01.mp3` … `scene_07.mp3` và file tổng `demo_voiceover.mp3`.

### Bước 3: Chạy server web & quay video tự động (tùy chọn)
```bash
# Terminal 1: Chạy ứng dụng HackForge AI
npm run dev

# Terminal 2: Quay video 1920x1080 và tự động ghép giọng nói bằng ffmpeg
npx playwright install chromium
node scripts/record_demo.mjs
```
Video thành phẩm sẽ được xuất tại `demo_output/Video_Demo_HackForgeAI.mp4`.
