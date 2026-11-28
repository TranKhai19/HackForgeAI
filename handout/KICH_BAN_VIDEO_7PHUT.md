# Kịch bản Video Thuyết trình & Trình diễn Sản phẩm (Tối đa 07 phút)

- **Thời lượng mục tiêu**: **06 phút 20 giây** (an toàn dưới giới hạn 07:00 của BTC)
- **Định dạng khuyến nghị**: Full HD `1920x1080`, 30fps, quay màn hình trình duyệt ở tỷ lệ 100% kèm giọng thuyết minh rõ ràng (OBS Studio / Loom / QuickTime).
- **Link nộp bài *(cập nhật sau khi tải lên)***: `[Dán link YouTube Không công khai (Unlisted) hoặc Google Drive đã mở quyền xem]`

---

## Phân bổ thời lượng & Thao tác quay

### 1. Mở đầu & Nêu vấn đề (00:00 – 00:50 · 50 giây)
- **Màn hình**: Mở Trang chủ `http://localhost:3000` (hoặc link Vercel).
- **Lời thoại gợi ý**:
  > "Xin chào Ban Giám khảo Cuộc thi Sáng tạo cùng AI 2026. Chúng em là nhóm sinh viên Khoa Khoa học Máy tính — Đại học Duy Tân, mang đến sản phẩm **HackForge AI** (mã hồ sơ A-006).
  > Trong các cuộc thi Hackathon 24 đến 48 giờ, Ban Tổ chức và Ban Giám khảo thường gặp 3 điểm nghẽn lớn: thứ nhất, thí sinh đăng ký lẻ khó tìm đồng đội bù trừ kỹ năng; thứ hai, xếp lịch gặp Mentor và Pitching thủ công dễ trùng giờ, đặc biệt khi Mentor đổi lịch đột xuất; và thứ ba, BGK chỉ có 5 đến 7 phút mỗi đội nên rất khó vừa nghe thuyết trình vừa đọc kịp kho GitHub để đặt câu hỏi phản biện sâu.
  > HackForge AI giải quyết trọn vẹn cả 3 bài toán này trong một không gian làm việc thống nhất."
- **Thao tác**: Bấm chuyển qua lại giữa `FinPulse VN` và `MediTriage AI` ngay trên thẻ **Đối chiếu Slide & GitHub** ở Hero → bấm **Mở ứng dụng điều phối**.

---

### 2. Vai trò Ban Tổ chức — Bảng điều phối & Smart Team Matching (00:50 – 02:15 · 85 giây)
- **Màn hình**: `/workspace` ở vai trò **Ban Tổ chức**.
- **Lời thoại gợi ý**:
  > "Hệ thống phân tách rõ 3 vai trò: Ban Tổ chức, Ban Giám khảo & Mentor, và Thí sinh. Trước tiên ở vai trò **Ban Tổ chức**, bảng điều phối cho thấy bức tranh toàn cảnh cuộc thi mô phỏng với 60 thí sinh, 12 đội thi, 8 Mentor và trạng thái nộp GitHub/Pitch Deck của từng đội — ví dụ phát hiện ngay đội T-10 còn thiếu Pitch Deck.
  > Tiếp theo là tính năng **Ghép đội AI (Smart Team Matching)**. Ở cột trái là 24 thí sinh đăng ký lẻ thuộc 4 nhóm vai trò Backend, Frontend/AI, UI/UX và Business."
- **Thao tác**:
  1. Chọn menu **Ghép đội AI**.
  2. Bấm nút **Ghép 24 thí sinh lẻ**.
  3. Chỉ chuột vào 6 thẻ đội vừa tạo ra kèm điểm cân bằng % và 4 thanh kỹ năng.
- **Lời thoại tiếp**:
  > "Chỉ trong chưa đầy 1 giây, thuật toán phân cụm cân bằng đã chia 24 thí sinh lẻ thành 6 đội hoàn chỉnh, mỗi đội đều đủ 4 vai trò cốt lõi và cân bằng trình độ, đạt độ cân bằng trung bình trên 90%."

---

### 3. Vai trò Ban Tổ chức — Auto-Scheduler & Xếp lại lịch cục bộ (02:15 – 03:20 · 65 giây)
- **Màn hình**: Menu **Điều phối lịch** (lưới khung giờ trực quan).
- **Lời thoại gợi ý**:
  > "Ở phân hệ **Điều phối lịch**, lịch gặp 8 Mentor và lịch Pitching được hiển thị trực quan theo lưới khung giờ. Điểm đặc biệt của HackForge AI là cơ chế **Xếp lại lịch cục bộ (Local Reschedule)**."
- **Thao tác**:
  1. Bấm **Mô phỏng Mentor đổi giờ** → chỉ vào thẻ đội `T-04 FinPulse VN` lúc `09:30–10:00` vừa chuyển màu hổ phách cảnh báo xung đột.
  2. Bấm **Xếp lại lịch cục bộ** → chỉ vào thẻ `T-04` vừa tự động di chuyển sang khung giờ trống `11:00–11:30` màu xanh lá.
  3. Bấm nhanh sang tab **Lịch Pitching (6 phiên)** để minh họa.
- **Lời thoại tiếp**:
  > "Như BGK thấy, khi TS. Nguyễn Đức Mẫn báo bận đột xuất lúc 9h30, hệ thống tự tìm khung trống và chuyển riêng đội T-04 sang 11h00 mà hoàn toàn không làm xáo trộn lịch của bất kỳ đội nào khác."

---

### 4. Vai trò Ban Giám khảo — AI Judge Copilot & Quét GitHub thật (03:20 – 05:15 · 115 giây)
- **Màn hình**: Nhấn nút chuyển vai trò sang **BGK & Mentor** ở góc trên bên phải.
- **Lời thoại gợi ý**:
  > "Khi chuyển sang vai trò **BGK & Mentor**, menu bên trái tự động ẩn phần ghép đội của BTC và mở thẳng **AI Judge Copilot**.
  > Chọn đội **T-04 FinPulse VN**. Ở tab **Đối chiếu Slide – Code**, AI phát hiện ngay điểm chênh lệch quan trọng: Slide 6 tuyên bố dùng mô hình Isolation Forest đạt F1 96.2%, nhưng bằng chứng trong tệp `api/fraud_engine.py` dòng 34 đến 59 chỉ là 4 lệnh if/else ngưỡng tĩnh.
  > Sang tab **Tóm tắt & Rủi ro**, BGK đọc nhanh phiếu tóm tắt 1 trang và cây thư mục cốt lõi đã lọc.
  > Sang tab **Câu hỏi & Chấm điểm**, hệ thống gợi ý 5 câu hỏi phản biện bám sát lỗ hổng kỹ thuật để BGK tích chọn khi hỏi, và chỉ tài khoản BGK mới có quyền kéo thanh trượt chấm điểm — AI không tự quyết định điểm số cuối cùng."
- **Thao tác**:
  1. Lướt qua 3 tab của đội `T-04 FinPulse VN` và bấm **Lưu điểm**.
  2. Nhấn **Quét GitHub Repo thật** → nhập URL một repo công khai thật (ví dụ `https://github.com/TranKhai19/HackForgeAI`) → nhấn **Bắt đầu quét** để chứng minh API phía máy chủ đọc trực tiếp cây thư mục GitHub và trả về phiếu phân tích mới.

---

### 5. Vai trò Thí sinh — Cổng riêng & Bảo mật RLS (05:15 – 06:00 · 45 giây)
- **Màn hình**: Chuyển vai trò sang **Thí sinh** trên thanh trên cùng.
- **Lời thoại gợi ý**:
  > "Cuối cùng là vai trò **Thí sinh** của đội T-04. Theo cơ chế phân quyền RLS, thí sinh chỉ thấy thành viên, lịch gặp Mentor, giờ Pitching và form nộp bài của riêng đội mình — hoàn toàn không thấy mã nguồn đội khác hay bảng điểm BGK. Thí sinh cũng nhận được phản hồi sớm về điểm cần hoàn thiện và có thể tự đặt thêm khung giờ trống với Mentor."
- **Thao tác**: Xem nhanh **Không gian đội T-04** → mở **Lịch của đội** → bấm thử **Đặt lịch khung này**.

---

### 6. Tổng kết & Hướng phát triển (06:00 – 06:20 · 20 giây)
- **Màn hình**: Quay lại Trang chủ hoặc slide kết.
- **Lời thoại gợi ý**:
  > "Toàn bộ hệ thống được bảo vệ khóa API phía máy chủ và dùng delimiter chống Prompt Injection. Chúng em kỳ vọng đưa HackForge AI áp dụng trực tiếp cho các mùa Hackathon tại Đại học Duy Tân. Cảm ơn Ban Giám khảo đã lắng nghe!"
