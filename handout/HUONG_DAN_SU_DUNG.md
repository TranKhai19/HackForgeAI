# Hướng dẫn sử dụng HackForge AI

Tài liệu này hướng dẫn từng bước sử dụng **HackForge AI** cho cả 3 đối tượng người dùng (**Ban Tổ chức**, **Ban Giám khảo & Mentor**, **Thí sinh**), đồng thời hướng dẫn kích hoạt chế độ quét trực tiếp kho GitHub thật bằng Gemini API.

---

## 1. Khởi chạy và truy cập

- **Khi truy cập bản trực tuyến (Vercel)**: Mở trực tiếp đường dẫn demo được cung cấp.
- **Khi chạy cục bộ trên máy**:
  1. Mở terminal tại thư mục dự án, chạy `npm install` (chỉ cần lần đầu).
  2. Chạy `npm run dev` và truy cập `http://localhost:3000`.
- Trên trang chủ, bạn có thể thử chuyển đổi nhanh giữa đội `FinPulse VN` và `MediTriage AI` ngay trong khung **Đối chiếu Slide & GitHub**, sau đó bấm **Mở Workspace** để vào ứng dụng chính.

---

## 2. Chuyển đổi vai trò dùng thử

Tại góc trên bên phải của `/workspace`, nhấn vào thanh **Chuyển vai trò** để trải nghiệm 3 không gian riêng biệt:

1. **Ban Tổ chức** (`Khải Trần Duy`)
2. **BGK & Mentor** (`TS. Nguyễn Đức Mẫn`)
3. **Thí sinh** (`Nguyễn Minh Khôi — Đội T-04`)

Mỗi lần chuyển vai trò, thanh điều hướng bên trái, thẻ quyền hạn (RLS) và màn hình làm việc sẽ tự động thay đổi đúng với quyền của vai trò đó.

---

## 3. Hướng dẫn theo từng vai trò

### A. Vai trò Ban Tổ chức (BTC)

1. **Bảng điều phối (`/workspace`)**:
   - Xem nhanh 4 chỉ số tổng quan: 60 thí sinh, 12 đội thi, tiến độ nộp GitHub/Pitch Deck và 8 Mentor trực.
   - Dùng bộ lọc trạng thái (`Tất cả`, `Đã phân tích`, `Đang chấm`, `Chờ nộp`) để phát hiện đội còn thiếu bài nộp (ví dụ đội `T-10` thiếu Pitch Deck).
   - Nhấn **Mở phiếu** để xem bản tóm tắt phân tích của từng đội ở chế độ chỉ xem.

2. **Ghép đội AI (Smart Team Matching)**:
   - Bên trái hiển thị danh sách **24 thí sinh đăng ký lẻ**, có thể lọc theo vai trò (`Backend`, `Frontend/AI`, `UI/UX`, `Business`).
   - Nhấn **Thêm thí sinh** nếu muốn thêm một thí sinh lẻ mới trực tiếp ngay trong lúc demo.
   - Nhấn **Ghép 24 thí sinh lẻ**: hệ thống chạy thuật toán cân bằng vai trò & trình độ, chia thành **6 đội cân bằng** kèm tỷ lệ % cân bằng và 4 thanh kỹ năng (`BE`, `AI/FE`, `UI/UX`, `Biz`).
   - Nhấn **Đặt lại** nếu muốn thử lại thao tác ghép đội.

3. **Điều phối lịch (Auto-Scheduler & Local Reschedule)**:
   - Chuyển đổi giữa tab **Lịch Mentor (8 phiên)** và **Lịch Pitching (6 phiên)** dạng lưới khung giờ trực quan.
   - **Thử nghiệm xử lý xung đột đột xuất**:
     1. Nhấn **Mô phỏng Mentor đổi giờ**: phiên `09:30–10:00` của `TS. Nguyễn Đức Mẫn` với đội `T-04 FinPulse VN` sẽ chuyển sang màu hổ phách cảnh báo xung đột.
     2. Nhấn **Xếp lại lịch cục bộ**: hệ thống tự động di chuyển riêng đội `T-04` sang khung giờ trống phù hợp (`11:00–11:30` hoặc khung trống gần nhất) mà **0 đội khác bị xáo trộn**.
     3. Nhấn **Khôi phục** để đưa lịch về trạng thái ban đầu.

---

### B. Vai trò Ban Giám khảo & Mentor (BGK)

1. **AI Judge Copilot** *(mở mặc định khi chọn vai trò BGK)*:
   - Chọn một trong 6 đội đã phân tích sẵn ở cột trái (chấm cam = có chênh lệch giữa Slide và Code; chấm xanh = khớp mã nguồn cao).
   - Khai thác gọn gàng qua **3 tab**:
     - **Đối chiếu Slide – Code**: Xem so sánh song song giữa lời hứa trên Pitch Deck và bằng chứng mã nguồn thực tế kèm đường dẫn tệp (`api/fraud_engine.py:L34-L59`).
     - **Tóm tắt & Rủi ro**: Đọc nhanh bản tóm tắt kỹ thuật 1 trang, cây thư mục cốt lõi đã lọc và các cảnh báo rủi ro kỹ thuật.
     - **Câu hỏi & Chấm điểm**: Tích chọn các câu hỏi phản biện đã hỏi trong 7 phút chấm thi; kéo 4 thanh trượt tiêu chí (`Kỹ thuật 30%`, `AI 30%`, `Sản phẩm & UX 20%`, `Thực thi & Bảo mật 20%`) rồi nhấn **Lưu điểm**.

2. **Quét trực tiếp một kho GitHub Repo thật**:
   - Nhấn nút **Quét GitHub Repo thật** ở góc trên bên phải.
   - Nhập URL một kho GitHub công khai bất kỳ (ví dụ `https://github.com/vercel/next.js` hoặc repo dự thi của đội bạn), nhập tên đội và dán trích đoạn cam kết trên Pitch Deck.
   - Nhấn **Bắt đầu quét**: hệ thống gọi `/api/analyze` đọc trực tiếp cấu trúc repo từ GitHub REST API, lọc cây thư mục và trả về phiếu chấm mới ngay đầu danh sách.

---

### C. Vai trò Thí sinh (`Đội T-04 · FinPulse VN`)

1. **Không gian đội T-04**: Xem danh sách 4 thành viên, trạng thái nộp bài, giờ gặp Mentor, giờ Pitching và **Phản hồi sớm từ AI** giúp đội kịp bổ sung trước khi ra hội đồng (không hiển thị điểm chấm của BGK hay dữ liệu đội khác).
2. **Nộp bài dự thi**: Cập nhật link GitHub Repo và tệp Pitch Deck của đội.
3. **Lịch của đội**: Xem lịch cố định của đội T-04 và nhấn **Đặt lịch khung này** để đăng ký thêm một khung giờ trống với Mentor.
4. **Hồ sơ kỹ năng**: Cập nhật vai trò thế mạnh và công nghệ cá nhân phục vụ ghép đội.

---

## 4. Cấu hình Gemini API & GitHub Token (Tùy chọn)

Ứng dụng hoạt động mượt mà ngay cả khi **chưa cấu hình khóa API** (vẫn quét được kho GitHub công khai bằng bộ phân tích cấu trúc cục bộ). Để kích hoạt phân tích ngữ nghĩa sâu bằng **Gemini 2.5 Flash** hoặc quét kho GitHub Private:

- **Cách 1 (Trong giao diện web — tiện cho demo)**:
  Nhấn **Cấu hình API thật** ở góc dưới thanh bên trái (vai trò BTC/BGK), nhập `Gemini API Key` và/hoặc `GitHub Token (read-only)` rồi nhấn **Lưu cho phiên này**. Khóa chỉ giữ trong bộ nhớ phiên tạm thời và gửi trực tiếp qua server route `/api/analyze`.
- **Cách 2 (Triển khai trên máy chủ / Vercel)**:
  Thêm 2 biến môi trường trong `.env.local` (hoặc mục Environment Variables trên Vercel):
  ```env
  GEMINI_API_KEY=your_gemini_api_key
  GITHUB_TOKEN=your_readonly_github_token
  ```

---

## 5. Xử lý sự cố thường gặp

- **Lỗi `GitHub API trả về mã 403` (vượt giới hạn gọi không đăng nhập)**: GitHub giới hạn 60 lượt/giờ cho IP chưa gắn token. Nhập thêm GitHub Personal Access Token (chỉ cần quyền đọc `public_repo`) trong mục **Cấu hình API thật** để nâng hạn mức lên 5.000 lượt/giờ.
- **Lỗi không tìm thấy repo (`404`)**: Kiểm tra đúng định dạng `https://github.com/<owner>/<repo>` và đảm bảo repo ở chế độ công khai (hoặc đã cấp token chỉ đọc).
