import React from "react";
import Link from "next/link";
import { CalendarClock, LayoutDashboard, Scale, Users } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { LandingHeroDossier } from "@/components/LandingHeroDossier";
import { HACKFORGE_TEAM } from "@/data/hackathonData";

const MODULES = [
  {
    tab: "overview",
    icon: LayoutDashboard,
    title: "Bảng điều phối",
    desc: "Theo dõi tiến độ 12 đội thi và bài nộp theo thời gian thực.",
  },
  {
    tab: "matching",
    icon: Users,
    title: "Ghép đội AI",
    desc: "Gom 24 thí sinh lẻ thành 6 đội cân bằng 4 vai trò trong dưới 5 giây.",
  },
  {
    tab: "scheduler",
    icon: CalendarClock,
    title: "Lịch Mentor & Pitching",
    desc: "Lưới khung giờ không trùng lặp, tự xếp lại cục bộ khi Mentor đổi giờ.",
  },
  {
    tab: "judge",
    icon: Scale,
    title: "AI Judge Copilot",
    desc: "Đọc trước GitHub và Pitch Deck, gợi ý câu hỏi phản biện cho BGK.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Minimal Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/">
            <BrandMark />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-secondary">
            <a href="#tinh-nang" className="hover:text-ink transition-colors">
              Bốn phân hệ
            </a>
            <a href="#ket-qua" className="hover:text-ink transition-colors">
              Kết quả kiểm thử
            </a>
            <a href="#doi-ngu" className="hover:text-ink transition-colors">
              Đội thi
            </a>
          </nav>

          <Link
            href="/workspace"
            className="inline-flex items-center rounded-lg bg-forge px-4 py-2 text-sm font-semibold text-white hover:bg-forge-hover transition-colors"
          >
            Mở Workspace
          </Link>
        </div>
      </header>

      <main>
        {/* Clean, Breathable Hero (No grid lines, generous whitespace) */}
        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-forge">
                Cuộc thi Sáng tạo cùng AI 2026 — Đại học Duy Tân
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-[44px] sm:leading-[1.16]">
                Điều phối Hackathon gọn nhẹ và chấm phản biện sâu cùng AI
              </h1>

              <p className="max-w-[52ch] text-base leading-relaxed text-ink-secondary">
                Ghép đội cân bằng kỹ năng, xếp lịch Mentor không trùng giờ và tự động đối chiếu
                Pitch Deck với mã nguồn GitHub trước giờ thuyết trình.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/workspace"
                  className="inline-flex items-center justify-center rounded-lg bg-forge px-5 py-3 text-sm font-semibold text-white hover:bg-forge-hover transition-colors"
                >
                  Mở ứng dụng điều phối
                </Link>
                <Link
                  href="/workspace?tab=judge"
                  className="inline-flex items-center justify-center rounded-lg bg-surface border border-hairline px-5 py-3 text-sm font-semibold text-ink hover:bg-subtle transition-colors"
                >
                  Xem thử AI Judge
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <LandingHeroDossier />
            </div>
          </div>
        </section>

        {/* Four Modules — Clean, low-text scannable row */}
        <section id="tinh-nang" className="border-t border-hairline bg-surface">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                Bốn công cụ trong một không gian làm việc
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Nhấn vào bất kỳ phân hệ nào để trải nghiệm trực tiếp với bộ dữ liệu mô phỏng.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MODULES.map((m) => {
                const Icon = m.icon;
                return (
                  <Link
                    key={m.tab}
                    href={`/workspace?tab=${m.tab}`}
                    className="group rounded-2xl bg-canvas p-6 transition-colors hover:bg-forge-soft/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-forge shadow-xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-base font-bold text-ink group-hover:text-forge transition-colors">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {m.desc}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quiet Benchmark Numbers */}
        <section id="ket-qua" className="border-t border-hairline bg-canvas">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              <div>
                <p className="font-display text-3xl font-bold text-ink">60</p>
                <p className="mt-1 text-sm text-ink-secondary">Thí sinh &amp; 8 Mentor mô phỏng</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-ink">&lt; 5 giây</p>
                <p className="mt-1 text-sm text-ink-secondary">Ghép 24 thí sinh lẻ thành 6 đội</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-ink">25–40s</p>
                <p className="mt-1 text-sm text-ink-secondary">Phân tích 1 cặp GitHub &amp; Deck</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-ink">85%</p>
                <p className="mt-1 text-sm text-ink-secondary">Câu hỏi phản biện đánh giá cao</p>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer id="doi-ngu" className="border-t border-hairline bg-surface">
          <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <BrandMark />
              <p className="mt-2 text-xs text-ink-muted">
                Mã hồ sơ A-006 — LCĐ Khoa Khoa học Máy tính, Đại học Duy Tân
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              {HACKFORGE_TEAM.map((m) => (
                <div key={m.studentId}>
                  <p className="font-semibold text-ink">{m.name}</p>
                  <p className="text-xs text-ink-muted">{m.className}</p>
                </div>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
