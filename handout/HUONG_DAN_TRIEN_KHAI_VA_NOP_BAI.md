# Hướng dẫn Triển khai Trực tuyến & Checklist Nộp Hồ sơ

Tài liệu này giúp đội thi hoàn tất 2 bước cuối cùng cần tài khoản cá nhân của đội (**Deploy lên Vercel** và **Tải video/tài liệu lên Google Drive & YouTube**).

---

## 1. Đẩy toàn bộ thay đổi mới lên GitHub

Kho mã nguồn của đội đã được gắn sẵn tại: `https://github.com/TranKhai19/HackForgeAI`

Chạy lệnh sau tại thư mục dự án để đẩy toàn bộ mã nguồn, `README.md`, `HUONG_DAN_SU_DUNG.md`, thư mục `docs/` và tệp PDF hồ sơ lên GitHub (tạo lịch sử commit minh bạch):

```bash
git add .
git commit -m "FEAT: complete 3-role workspace, docs, prompt log and Mau 1 PDF dossier"
git push origin main
```

---

## 2. Triển khai trực tuyến (Deploy) lên Vercel trong 2 phút

1. Truy cập https://vercel.com và đăng nhập bằng tài khoản GitHub (`TranKhai19`).
2. Chọn **Add New → Project** → chọn kho `HackForgeAI` → bấm **Import**.
3. Tại mục **Root Directory**, nhấn **Edit** và chọn thư mục **`web`** (Framework Preset sẽ tự nhận diện là **Next.js**).
4. *(Tùy chọn)* Mở mục **Environment Variables** và thêm:
   - `GEMINI_API_KEY`: Khóa API từ Google AI Studio (để bật chế độ phân tích ngữ nghĩa sâu trực tiếp).
   - `GITHUB_TOKEN`: Personal Access Token phạm vi chỉ đọc (`public_repo`) để tránh giới hạn 60 lượt/giờ của GitHub API.
5. Nhấn **Deploy**. Sau ~1 phút bạn sẽ nhận được đường dẫn dạng `https://hackforge-ai-xxxx.vercel.app`.
6. Cập nhật đường dẫn này vào:
   - `README.md` (mục Đường dẫn nộp bài)
   - Mục 11 của hồ sơ nộp BTC.

---

## 3. Checklist 6 hạng mục bắt buộc trước khi nộp bài

| STT | Hạng mục yêu cầu của BTC | Trạng thái trong dự án | Việc đội thi cần làm thêm |
| :-: | :--- | :--- | :--- |
| 1 | **Hồ sơ mô tả sản phẩm (PDF, tối đa 12 trang) theo Mẫu 1** | Đã xuất sẵn `HoSo_Mau1_A-006_HackForgeAI.pdf` kèm ảnh giao diện thực tế | Điền 2 link (Demo Vercel & Video YouTube) nếu cần, ký tên đại diện đội thi |
| 2 | **Video thuyết trình & demo (tối đa 07 phút)** | Đã soạn kịch bản chi tiết tại `docs/KICH_BAN_VIDEO_7PHUT.md` | Quay màn hình theo kịch bản (~6p20s), đăng YouTube chế độ **Không công khai (Unlisted)** hoặc Google Drive mở quyền xem |
| 3 | **Prompt Log đầy đủ (System Prompt + lịch sử hội thoại)** | Đã hoàn thiện tại `docs/PROMPT_LOG.md` | Đưa vào thư mục Google Drive nộp BTC (mở quyền *Bất kỳ ai có liên kết đều có thể xem*) |
| 4 | **Bản kê khai công cụ AI, mô hình, thư viện, Dataset, API** | Đã hoàn thiện tại `docs/KE_KHAI_TAI_NGUYEN_AI.md` | Đưa vào thư mục Google Drive & đối chiếu với Mục 4, 9 của Mẫu 1 |
| 5 | **Đường dẫn sản phẩm triển khai trực tuyến + HDSD + tài khoản dùng thử** | Đã có `HUONG_DAN_SU_DUNG.md` và bộ chuyển 3 vai trò dùng thử ngay không cần đăng ký | Deploy lên Vercel theo Mục 2 ở trên và gửi kèm URL |
| 6 | **Đường dẫn kho mã nguồn có lịch sử thay đổi** | Đã gắn `https://github.com/TranKhai19/HackForgeAI` | Chạy `git push origin main` và đảm bảo repo ở chế độ **Public** (hoặc mời tài khoản BTC nếu yêu cầu) |
