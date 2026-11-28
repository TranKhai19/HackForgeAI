# HackForge AI — Nền tảng Điều phối Hackathon & Trợ lý Phản biện BGK

> **Sản phẩm dự thi Bảng A — Cuộc thi Sáng tạo cùng AI 2026**
> Thành đoàn Đà Nẵng & BCH Đoàn Đại học Duy Tân · Mã hồ sơ: **A-006**

**HackForge AI** là ứng dụng web điều phối trọn vòng đời một cuộc thi Hackathon 48 giờ và hỗ trợ Ban Giám khảo (BGK) phản biện kỹ thuật sâu sắc hơn. Hệ thống tự động ghép thí sinh đăng ký lẻ thành các đội cân bằng kỹ năng, xếp lịch Mentor & Pitching không trùng giờ kèm xếp lại lịch cục bộ (Local Reschedule), và đọc trước kho mã nguồn GitHub kết hợp Pitch Deck để sinh phiếu tóm tắt 1 trang cùng danh sách câu hỏi phản biện trúng đích.

---

## Cấu trúc thư mục dự án

```text
HackForgeAI/
├── README.md        # Tài liệu mô tả sản phẩm & hướng dẫn khởi chạy
├── web/             # Toàn bộ mã nguồn ứng dụng web Next.js 15 & scripts
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx               # Trang chủ giới thiệu sản phẩm
│   │   │   ├── workspace/page.tsx     # Không gian làm việc phân quyền 3 vai trò
│   │   │   └── api/analyze/route.ts   # API Route quét GitHub + Gemini chống Prompt Injection
│   │   ├── components/workspace/      # 5 phân hệ giao diện theo vai trò
│   │   ├── data/hackathonData.ts      # Dữ liệu mô phỏng (60 thí sinh, 8 Mentor, 12 đội)
│   │   └── lib/algorithms.ts          # Thuật toán Smart Team Matching & Local Reschedule
│   ├── scripts/                       # Script hỗ trợ tạo demo
│   ├── package.json
│   └── .env.example
└── handout/         # Toàn bộ hồ sơ nộp bài & tài liệu hướng dẫn
    ├── HoSo_Mau1_A-006_HackForgeAI.pdf   # Hồ sơ mô tả sản phẩm theo Mẫu 1 (6 trang A4)
    ├── Mau1_A-006.docx                   # Bản gốc Mẫu 1
    ├── HUONG_DAN_SU_DUNG.md              # Hướng dẫn sử dụng cho 3 vai trò
    ├── PROMPT_LOG.md                     # System Prompt & lịch sử hội thoại AI đầy đủ
    ├── KE_KHAI_TAI_NGUYEN_AI.md          # Bản kê khai công cụ AI, mô hình, thư viện, API
    ├── KICH_BAN_VIDEO_7PHUT.md           # Kịch bản video demo <= 7 phút
    ├── HUONG_DAN_TRIEN_KHAI_VA_NOP_BAI.md
    └── screenshots/                      # Ảnh chụp màn hình thực tế của ứng dụng
```

---

## Đội thi thực hiện

| STT | Họ và tên | MSSV | Lớp | Vai trò |
| :-: | :--- | :---: | :---: | :--- |
| 1 | **Khải Trần Duy** *(Đội trưởng)* | `32311570033` | K32MCS1 | Kiến trúc Multi-Agent, Full-stack & Điều phối |
| 2 | **Võ Hoàng Phúc** | `31211380310` | K31TKM | Thuật toán ghép đội (BGE-M3 / pgvector) & Backend |
| 3 | **Nguyễn Trí Hưng** | `31211446406` | K31HP-TBM | Giao diện Next.js, Auto-Scheduler & Kiểm thử |

*Đơn vị: LCĐ Khoa Khoa học Máy tính — Đại học Duy Tân.*

---

## Tính năng cốt lõi & Phân quyền 3 vai trò

Ứng dụng tách bạch hoàn toàn giao diện và quyền hạn (mô phỏng Supabase RLS) qua bộ chuyển vai trò ở góc trên bên phải của `/workspace`:

| Vai trò | Tài khoản dùng thử | Không gian & Chức năng chính |
| :--- | :--- | :--- |
| **Ban Tổ chức (BTC)** | Khải Trần Duy | Bảng điều phối 12 đội thi; **Smart Team Matching** ghép 24 thí sinh lẻ thành 6 đội cân bằng 4 vai trò; **Auto-Scheduler** lưới khung giờ + **Local Reschedule**; giám sát phân tích (không can thiệp điểm BGK). |
| **BGK & Mentor** | TS. Nguyễn Đức Mẫn | **AI Judge Copilot** 3 tab (*Đối chiếu Slide – Code*, *Tóm tắt & Rủi ro*, *Câu hỏi & Chấm điểm*); quét trực tiếp GitHub Repo thật qua `/api/analyze`; chấm và lưu điểm có trọng số; xem lịch cố vấn & Pitching. |
| **Thí sinh** | Nguyễn Minh Khôi *(Đội T-04)* | Cổng riêng chỉ xem dữ liệu đội mình (RLS): thành viên đội, nộp bài GitHub/Pitch Deck, phản hồi sớm trước giờ chấm, lịch riêng & đặt thêm khung giờ Mentor, cập nhật hồ sơ kỹ năng. |

---

## Cài đặt và chạy ứng dụng web

### Yêu cầu môi trường
- Node.js >= 20.x và npm >= 10.x

### Chạy cục bộ
```bash
# 1. Di chuyển vào thư mục mã nguồn web
cd web

# 2. Cài đặt thư viện
npm install

# 3. (Tùy chọn) Cấu hình Gemini API Key & GitHub Token chỉ đọc
cp .env.example .env.local

# 4. Khởi chạy server phát triển
npm run dev
```

Mở trình duyệt tại `http://localhost:3000` (Trang chủ) hoặc `http://localhost:3000/workspace` (Ứng dụng 3 vai trò).

### Triển khai trực tuyến (Vercel)
Khi import kho GitHub `https://github.com/TranKhai19/HackForgeAI` vào Vercel, chọn **Root Directory = `web`** (Framework: Next.js) và bấm **Deploy**. Xem chi tiết tại `handout/HUONG_DAN_TRIEN_KHAI_VA_NOP_BAI.md`.

---

## Đường dẫn nộp bài

- **Kho mã nguồn GitHub**: https://github.com/TranKhai19/HackForgeAI
- **Đường dẫn triển khai trực tuyến (Demo Web)**: `[Cập nhật URL Vercel sau khi deploy]`
- **Video thuyết trình & demo (<= 7 phút)**: `[Cập nhật link YouTube không công khai / Google Drive đã mở quyền]`
- **Thư mục Google Drive minh chứng & Prompt Log**: `[Cập nhật link Google Drive đã mở quyền xem]`
