"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarClock,
  FileUp,
  Home,
  KeyRound,
  LayoutDashboard,
  Menu,
  Scale,
  Shield,
  UserCircle2,
  Users,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SOLO_PARTICIPANTS } from "@/data/hackathonData";
import { MatchedTeam, Participant, UserRole } from "@/types/hackathon";
import { OverviewModule } from "./OverviewModule";
import { TeamMatchingModule } from "./TeamMatchingModule";
import { SchedulerModule } from "./SchedulerModule";
import { JudgeCopilotModule } from "./JudgeCopilotModule";
import { ParticipantPortalModule, ParticipantSubView } from "./ParticipantPortalModule";

type TabId =
  | "overview"
  | "matching"
  | "scheduler"
  | "judge"
  | "p-home"
  | "p-submit"
  | "p-schedule"
  | "p-profile";

interface NavItem {
  id: TabId;
  label: string;
  icon: React.ElementType;
}

const ROLE_CONFIG: Record<
  UserRole,
  {
    label: string;
    personaName: string;
    personaTitle: string;
    permissionNote: string;
    defaultTab: TabId;
    navItems: NavItem[];
  }
> = {
  btc: {
    label: "Ban Tổ chức",
    personaName: "Khải Trần Duy",
    personaTitle: "Trưởng BTC — Quản trị sự kiện",
    permissionNote: "Toàn quyền điều phối đội & lịch (chỉ xem điểm BGK)",
    defaultTab: "overview",
    navItems: [
      { id: "overview", label: "Bảng điều phối", icon: LayoutDashboard },
      { id: "matching", label: "Ghép đội AI", icon: Users },
      { id: "scheduler", label: "Điều phối lịch", icon: CalendarClock },
      { id: "judge", label: "Giám sát phân tích", icon: Scale },
    ],
  },
  judge: {
    label: "BGK & Mentor",
    personaName: "TS. Nguyễn Đức Mẫn",
    personaTitle: "Hội đồng Giám khảo & Mentor",
    permissionNote: "Quyền đọc mã nguồn, phản biện & chấm điểm",
    defaultTab: "judge",
    navItems: [
      { id: "judge", label: "AI Judge Copilot", icon: Scale },
      { id: "scheduler", label: "Lịch cố vấn & Chấm thi", icon: CalendarClock },
      { id: "overview", label: "Danh sách bài nộp", icon: LayoutDashboard },
    ],
  },
  participant: {
    label: "Thí sinh",
    personaName: "Nguyễn Minh Khôi",
    personaTitle: "Đội T-04 · FinPulse VN",
    permissionNote: "RLS: Chỉ xem & nộp bài cho đội T-04",
    defaultTab: "p-home",
    navItems: [
      { id: "p-home", label: "Không gian đội T-04", icon: Home },
      { id: "p-submit", label: "Nộp bài dự thi", icon: FileUp },
      { id: "p-schedule", label: "Lịch của đội", icon: CalendarClock },
      { id: "p-profile", label: "Hồ sơ kỹ năng", icon: UserCircle2 },
    ],
  },
};

export function WorkspaceShell() {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab") as TabId | null;

  const [role, setRole] = useState<UserRole>(() => {
    if (rawTab === "judge") return "judge";
    return "btc";
  });

  const [activeTab, setActiveTab] = useState<TabId>(() => {
    if (rawTab && ["overview", "matching", "scheduler", "judge"].includes(rawTab)) {
      return rawTab;
    }
    return "overview";
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Shared state across tabs
  const [soloPool, setSoloPool] = useState<Participant[]>(SOLO_PARTICIPANTS);
  const [matchedTeams, setMatchedTeams] = useState<MatchedTeam[]>([]);
  const [matchDurationMs, setMatchDurationMs] = useState<number | null>(null);
  const [selectedTeamCodeForJudge, setSelectedTeamCodeForJudge] = useState<string | undefined>(
    undefined
  );
  const [judgeScores, setJudgeScores] = useState<Record<string, number>>({});

  // Optional session-only API keys modal
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [githubToken, setGithubToken] = useState("");

  const currentRoleConfig = ROLE_CONFIG[role];

  const handleRoleChange = (nextRole: UserRole) => {
    setRole(nextRole);
    setActiveTab(ROLE_CONFIG[nextRole].defaultTab);
    setMobileMenuOpen(false);
  };

  const handleNavigateTab = (tab: TabId, teamCode?: string) => {
    if (teamCode) setSelectedTeamCodeForJudge(teamCode);
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const handleSaveScore = (teamCode: string, totalScore: number) => {
    setJudgeScores((prev) => ({ ...prev, [teamCode]: totalScore }));
  };

  const participantViewMap: Record<string, ParticipantSubView> = {
    "p-home": "team-home",
    "p-submit": "submit",
    "p-schedule": "my-schedule",
    "p-profile": "profile",
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col lg:flex-row">
      {/* Desktop Left Rail — Dynamically filtered by Role */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-hairline bg-surface">
        <div className="flex h-16 items-center px-5 border-b border-hairline">
          <Link href="/">
            <BrandMark />
          </Link>
        </div>

        {/* Active Role Identity Card */}
        <div className="mx-3 mt-4 rounded-xl bg-canvas p-3 border border-hairline">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forge-soft text-xs font-bold text-forge">
              {currentRoleConfig.personaName.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-ink truncate">
                {currentRoleConfig.personaName}
              </p>
              <p className="text-[11px] text-ink-muted truncate">
                {currentRoleConfig.personaTitle}
              </p>
            </div>
          </div>
          <p className="mt-2 pt-2 border-t border-hairline text-[11px] text-ink-secondary flex items-start gap-1.5 leading-snug">
            <Shield className="h-3 w-3 text-forge shrink-0 mt-0.5" />
            <span>{currentRoleConfig.permissionNote}</span>
          </p>
        </div>

        {/* Role-Specific Navigation */}
        <nav className="flex-1 p-3 space-y-1 mt-1">
          {currentRoleConfig.navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                  active
                    ? "bg-forge-soft text-forge font-semibold"
                    : "text-ink-secondary font-medium hover:bg-canvas hover:text-ink"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-forge" : "text-ink-muted"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-hairline p-4 space-y-2.5">
          {role !== "participant" && (
            <button
              type="button"
              onClick={() => setApiModalOpen(true)}
              className="w-full flex items-center justify-between rounded-lg border border-hairline bg-canvas px-3 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle transition-colors"
            >
              <span className="inline-flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-forge" />
                Cấu hình API thật
              </span>
              <span
                className={`h-2 w-2 rounded-full ${
                  geminiApiKey ? "bg-ok" : "bg-slate-300"
                }`}
              />
            </button>
          )}

          <Link
            href="/"
            className="flex items-center gap-1.5 px-1 text-xs font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Về trang giới thiệu
          </Link>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Context Bar with Prominent Role Switcher */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-hairline bg-surface/95 backdrop-blur-sm px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden rounded-md border border-hairline p-2 text-ink"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <div className="lg:hidden">
              <BrandMark compact />
            </div>
            <span className="hidden sm:inline-block text-xs font-medium text-ink-muted">
              DTU AI Hackathon 2026
            </span>
          </div>

          {/* Role Switcher */}
          <div className="flex items-center gap-2.5">
            <span className="hidden md:inline text-xs text-ink-muted">
              Chuyển vai trò:
            </span>
            <div className="inline-flex rounded-lg bg-subtle p-1 text-xs">
              {(["btc", "judge", "participant"] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleChange(r)}
                  className={`rounded-md px-3 py-1.5 font-semibold transition-colors ${
                    role === r
                      ? "bg-surface text-ink shadow-xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {ROLE_CONFIG[r].label}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-hairline bg-surface p-3 space-y-1">
            {currentRoleConfig.navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold ${
                    active ? "bg-forge-soft text-forge" : "text-ink-secondary"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Module Content */}
        <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto">
          {role === "participant" ? (
            <ParticipantPortalModule
              view={participantViewMap[activeTab] || "team-home"}
              onNavigateView={(v) => {
                const rev: Record<ParticipantSubView, TabId> = {
                  "team-home": "p-home",
                  submit: "p-submit",
                  "my-schedule": "p-schedule",
                  profile: "p-profile",
                };
                setActiveTab(rev[v]);
              }}
            />
          ) : (
            <>
              {activeTab === "overview" && (
                <OverviewModule
                  role={role}
                  matchedCount={matchedTeams.length}
                  judgeScores={judgeScores}
                  onNavigateTab={(t, code) => handleNavigateTab(t, code)}
                />
              )}

              {activeTab === "matching" && role === "btc" && (
                <TeamMatchingModule
                  soloPool={soloPool}
                  matchedTeams={matchedTeams}
                  matchDurationMs={matchDurationMs}
                  onAddParticipant={(p) => setSoloPool((prev) => [p, ...prev])}
                  onRunMatching={(teams, ms) => {
                    setMatchedTeams(teams);
                    setMatchDurationMs(ms);
                  }}
                  onResetMatching={() => {
                    setMatchedTeams([]);
                    setMatchDurationMs(null);
                  }}
                />
              )}

              {activeTab === "scheduler" && <SchedulerModule />}

              {activeTab === "judge" && (
                <JudgeCopilotModule
                  key={`${role}-${selectedTeamCodeForJudge || "default"}`}
                  initialTeamCode={selectedTeamCodeForJudge}
                  canScore={role === "judge"}
                  geminiApiKey={geminiApiKey}
                  githubToken={githubToken}
                  onOpenApiModal={() => setApiModalOpen(true)}
                  onSaveScore={handleSaveScore}
                  savedScores={judgeScores}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* API Configuration Modal */}
      {apiModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="api-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-hairline bg-surface p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 id="api-modal-title" className="font-display text-base font-bold text-ink">
                  Cấu hình khóa API (Tùy chọn)
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Khóa chỉ lưu tạm trong phiên hiện tại và gửi qua API Route phía máy chủ
                  (/api/analyze).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApiModalOpen(false)}
                aria-label="Đóng hộp thoại"
                className="rounded-lg p-1 text-ink-muted hover:bg-subtle"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Gemini API Key
                </label>
                <input
                  type="password"
                  value={geminiApiKey}
                  onChange={(e) => setGeminiApiKey(e.target.value)}
                  placeholder="AIza..."
                  className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  GitHub Token (chỉ đọc / Read-only)
                </label>
                <input
                  type="password"
                  value={githubToken}
                  onChange={(e) => setGithubToken(e.target.value)}
                  placeholder="ghp_... hoặc github_pat_..."
                  className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setGeminiApiKey("");
                  setGithubToken("");
                }}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-ink-muted hover:bg-subtle"
              >
                Xóa khóa
              </button>
              <button
                type="button"
                onClick={() => setApiModalOpen(false)}
                className="rounded-lg bg-forge px-4 py-1.5 text-xs font-semibold text-white hover:bg-forge-hover"
              >
                Lưu cho phiên này
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
