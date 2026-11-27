"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  FileCode2,
  FileText,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { INITIAL_SCHEDULE, MENTORS, SUBMISSION_DOSSIERS } from "@/data/hackathonData";
import { SkillRole } from "@/types/hackathon";

export type ParticipantSubView = "team-home" | "submit" | "my-schedule" | "profile";

interface ParticipantPortalModuleProps {
  view: ParticipantSubView;
  onNavigateView: (view: ParticipantSubView) => void;
}

const MY_TEAM = {
  code: "T-04",
  name: "FinPulse VN",
  project: "FinPulse — Trợ lý cảnh báo chi tiêu & gian lận giao dịch SME",
  members: [
    { name: "Nguyễn Minh Khôi", role: "Backend", studentId: "28211145012" },
    { name: "Võ Thanh Tùng", role: "Frontend/AI", studentId: "28211270815" },
    { name: "Nguyễn Thảo Vy", role: "UI/UX", studentId: "28211530119" },
    { name: "Đinh Quỳnh Nhi", role: "Business/Pitching", studentId: "28211820410" },
  ],
};

export function ParticipantPortalModule({
  view,
  onNavigateView,
}: ParticipantPortalModuleProps) {
  const myDossier = SUBMISSION_DOSSIERS[0]; // T-04 FinPulse VN
  const [githubUrl, setGithubUrl] = useState(myDossier.githubUrl);
  const [deckName, setDeckName] = useState(myDossier.pitchDeckName);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  // Mentor booking state for participant
  const [bookedExtraSlot, setBookedExtraSlot] = useState<{
    timeRange: string;
    mentorName: string;
    specialty: string;
  } | null>(null);

  // Solo profile form state
  const [myRole, setMyRole] = useState<SkillRole>("Backend");
  const [myLevel, setMyLevel] = useState("Vững");
  const [mySkills, setMySkills] = useState("FastAPI, PostgreSQL, Docker, Redis");
  const [profileSaved, setProfileSaved] = useState(false);

  const mySlots = INITIAL_SCHEDULE.filter((s) => s.teamCode === MY_TEAM.code);

  if (view === "team-home") {
    return (
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-forge">
              Không gian Thí sinh — Quyền chỉ xem dữ liệu đội mình (RLS)
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-ink">
              Đội {MY_TEAM.code} — {MY_TEAM.name}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onNavigateView("submit")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-forge px-4 py-2 text-xs font-semibold text-white hover:bg-forge-hover transition-colors"
          >
            <Send className="h-3.5 w-3.5" />
            Cập nhật bài nộp
          </button>
        </div>

        {/* 3 Clean Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-surface border border-hairline p-5">
            <p className="text-xs text-ink-muted">Trạng thái bài nộp</p>
            <p className="mt-1 font-display text-lg font-bold text-ok flex items-center gap-1.5">
              <CheckCircle2 className="h-5 w-5" />
              Đã nộp đủ GitHub &amp; Deck
            </p>
            <p className="mt-1 text-xs text-ink-secondary">Cập nhật lúc 16:12 hôm nay</p>
          </div>

          <div className="rounded-xl bg-surface border border-hairline p-5">
            <p className="text-xs text-ink-muted">Phiên Mentor sắp tới</p>
            <p className="mt-1 font-mono text-lg font-bold text-ink">09:30–10:00</p>
            <p className="mt-1 text-xs text-ink-secondary">
              TS. Nguyễn Đức Mẫn — Bàn Mentor 01
            </p>
          </div>

          <div className="rounded-xl bg-surface border border-hairline p-5">
            <p className="text-xs text-ink-muted">Lịch Pitching chính thức</p>
            <p className="mt-1 font-mono text-lg font-bold text-ink">14:00–14:15</p>
            <p className="mt-1 text-xs text-ink-secondary">Phòng 302 (Hội đồng BGK 2)</p>
          </div>
        </div>

        {/* Team Roster + Early Self-Check Alert */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-2xl bg-surface border border-hairline p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-ink">
                Thành viên đội ({MY_TEAM.members.length})
              </h2>
              <span className="rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-medium text-ok">
                Đủ 4 vai trò
              </span>
            </div>
            <ul className="divide-y divide-hairline">
              {MY_TEAM.members.map((m) => (
                <li key={m.studentId} className="py-3 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-ink">{m.name}</p>
                    <p className="font-mono text-xs text-ink-muted">{m.studentId}</p>
                  </div>
                  <span className="rounded-md bg-canvas px-2.5 py-1 text-xs font-medium text-ink-secondary">
                    {m.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-surface border border-hairline p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-ink">
                Phản hồi sớm cho đội trước giờ chấm
              </h2>
              <span className="text-xs text-ink-muted">Không hiển thị điểm BGK</span>
            </div>

            <div className="rounded-xl bg-signal-soft p-4 space-y-1.5">
              <p className="text-xs font-semibold text-signal flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5" />
                Gợi ý hoàn thiện trước khi Pitching
              </p>
              <p className="text-sm text-ink leading-relaxed">
                Slide 6 đang đề cập mô hình Isolation Forest nhưng mã nguồn hiện dùng luật ngưỡng
                tĩnh. Đội nên bổ sung mô tả rõ phạm vi MVP hoặc đẩy notebook huấn luyện lên GitHub.
              </p>
            </div>

            <div className="rounded-xl bg-canvas p-4 flex items-center justify-between text-xs text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-ok" />
                Mã nguồn của đội được bảo vệ riêng tư, các đội khác không thể xem.
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === "submit") {
    return (
      <div className="max-w-2xl space-y-6">
        <div>
          <p className="text-xs font-medium text-forge">Đội {MY_TEAM.code} — {MY_TEAM.name}</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink">
            Nộp bài dự thi &amp; Kiểm tra trước
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Cập nhật đường dẫn kho GitHub và Pitch Deck trước hạn 17:00. Hệ thống sẽ chỉ đọc
            (read-only) để tạo bản tóm tắt kỹ thuật cho Ban Giám khảo.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmittedNotice(
              "Đã lưu bài nộp mới nhất cho đội T-04. Hệ thống Pre-Judge Analyzer đang đồng bộ bản tóm tắt."
            );
          }}
          className="rounded-2xl bg-surface border border-hairline p-6 space-y-5"
        >
          <div>
            <label className="block text-xs font-semibold text-ink mb-1.5">
              Đường dẫn GitHub Repository của đội
            </label>
            <div className="relative">
              <FileCode2 className="h-4 w-4 text-ink-muted absolute left-3 top-2.5" />
              <input
                type="url"
                required
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="w-full rounded-lg border border-hairline bg-canvas pl-9 pr-3 py-2 font-mono text-xs text-ink"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink mb-1.5">
              Tệp Pitch Deck (PDF / Slide)
            </label>
            <div className="relative">
              <FileText className="h-4 w-4 text-ink-muted absolute left-3 top-2.5" />
              <input
                type="text"
                required
                value={deckName}
                onChange={(e) => setDeckName(e.target.value)}
                className="w-full rounded-lg border border-hairline bg-canvas pl-9 pr-3 py-2 text-sm text-ink"
              />
            </div>
          </div>

          {submittedNotice && (
            <div className="rounded-xl bg-ok-soft px-4 py-3 text-xs font-medium text-ok flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{submittedNotice}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-forge px-5 py-2.5 text-sm font-semibold text-white hover:bg-forge-hover transition-colors"
            >
              Xác nhận nộp bài
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (view === "my-schedule") {
    return (
      <div className="space-y-8">
        <div>
          <p className="text-xs font-medium text-forge">Lịch riêng của đội {MY_TEAM.code}</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink">
            Lịch gặp Mentor &amp; Giờ thuyết trình
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mySlots.map((slot) => (
            <div
              key={slot.id}
              className="rounded-2xl bg-surface border border-hairline p-5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-forge">
                  {slot.timeRange}
                </span>
                <span className="rounded-full bg-subtle px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                  {slot.type === "mentor" ? "Cố vấn Mentor" : "Pitching BGK"}
                </span>
              </div>
              <p className="text-sm font-semibold text-ink">
                {slot.mentorName ? `${slot.mentorName} (${slot.mentorSpecialty})` : slot.room}
              </p>
              <p className="text-xs text-ink-secondary">{slot.topic}</p>
              <p className="text-xs text-ink-muted pt-1">Địa điểm: {slot.room}</p>
            </div>
          ))}

          {bookedExtraSlot && (
            <div className="rounded-2xl bg-ok-soft border border-emerald-200 p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-ok">
                  {bookedExtraSlot.timeRange}
                </span>
                <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-ok">
                  Vừa đặt thêm
                </span>
              </div>
              <p className="text-sm font-semibold text-ink">
                {bookedExtraSlot.mentorName} ({bookedExtraSlot.specialty})
              </p>
              <p className="text-xs text-ink-secondary">
                Phiên hỗ trợ bổ sung do đội T-04 đăng ký.
              </p>
            </div>
          )}
        </div>

        {/* Book an open mentor slot */}
        <div className="rounded-2xl bg-surface border border-hairline p-6 space-y-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-forge" />
            <h2 className="font-display text-base font-semibold text-ink">
              Đặt thêm khung giờ trống với Mentor
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MENTORS.slice(2, 5).map((m) => (
              <div
                key={m.id}
                className="rounded-xl bg-canvas p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">{m.name}</p>
                  <p className="text-xs text-ink-muted">{m.specialties.join(", ")}</p>
                  <p className="mt-2 font-mono text-xs text-forge">
                    Trống lúc {m.availableSlots[m.availableSlots.length - 1]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setBookedExtraSlot({
                      timeRange: m.availableSlots[m.availableSlots.length - 1],
                      mentorName: m.name,
                      specialty: m.specialties[0],
                    })
                  }
                  className="rounded-lg bg-surface border border-hairline px-3 py-1.5 text-xs font-semibold text-ink hover:bg-subtle transition-colors"
                >
                  Đặt lịch khung này
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // view === "profile"
  return (
    <div className="max-w-xl space-y-6">
      <div>
        <p className="text-xs font-medium text-forge">Hồ sơ kỹ năng thí sinh</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink">
          Cập nhật kỹ năng cá nhân
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Dữ liệu này được dùng cho thuật toán Smart Team Matching (BGE-M3) nếu bạn đăng ký thi lẻ.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setProfileSaved(true);
        }}
        className="rounded-2xl bg-surface border border-hairline p-6 space-y-4"
      >
        <div className="flex items-center gap-3 pb-3 border-b border-hairline">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forge-soft text-forge">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Nguyễn Minh Khôi</p>
            <p className="font-mono text-xs text-ink-muted">MSSV: 28211145012 — Kỹ thuật Phần mềm</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-ink mb-1">Vai trò thế mạnh</label>
            <select
              value={myRole}
              onChange={(e) => {
                setMyRole(e.target.value as SkillRole);
                setProfileSaved(false);
              }}
              className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
            >
              <option value="Backend">Backend</option>
              <option value="Frontend/AI">Frontend/AI</option>
              <option value="UI/UX">UI/UX</option>
              <option value="Business/Pitching">Business/Pitching</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink mb-1">Mức độ tự tin</label>
            <select
              value={myLevel}
              onChange={(e) => {
                setMyLevel(e.target.value);
                setProfileSaved(false);
              }}
              className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
            >
              <option value="Vững">Vững</option>
              <option value="Khá">Khá</option>
              <option value="Cơ bản">Cơ bản</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink mb-1">
            Công nghệ &amp; Kỹ năng chính
          </label>
          <input
            type="text"
            value={mySkills}
            onChange={(e) => {
              setMySkills(e.target.value);
              setProfileSaved(false);
            }}
            className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
          />
        </div>

        {profileSaved && (
          <p className="rounded-lg bg-ok-soft px-3.5 py-2.5 text-xs font-medium text-ok">
            Đã cập nhật hồ sơ vector kỹ năng cá nhân.
          </p>
        )}

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="rounded-lg bg-forge px-4 py-2 text-xs font-semibold text-white hover:bg-forge-hover"
          >
            Lưu hồ sơ kỹ năng
          </button>
        </div>
      </form>
    </div>
  );
}
