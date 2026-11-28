"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Check, Clock, Minus } from "lucide-react";
import {
  EXTRA_OVERVIEW_TEAMS,
  HACKATHON_EVENT,
  SUBMISSION_DOSSIERS,
} from "@/data/hackathonData";
import { UserRole } from "@/types/hackathon";

interface OverviewModuleProps {
  role: UserRole;
  matchedCount: number;
  judgeScores: Record<string, number>;
  onNavigateTab: (tab: "overview" | "matching" | "scheduler" | "judge", teamCode?: string) => void;
}

export function OverviewModule({
  role,
  matchedCount,
  judgeScores,
  onNavigateTab,
}: OverviewModuleProps) {
  const [statusFilter, setStatusFilter] = useState<string>("Tất cả");

  const allTeams = useMemo(() => {
    const fromDossiers = SUBMISSION_DOSSIERS.map((d) => ({
      teamCode: d.teamCode,
      teamName: d.teamName,
      track: d.track,
      githubSubmitted: true,
      deckSubmitted: true,
      status: d.status,
      hasMismatch: d.crossChecks.some((c) => c.verdict === "mismatch"),
      hasFullDossier: true,
    }));

    const extra = EXTRA_OVERVIEW_TEAMS.map((t) => ({
      teamCode: t.teamCode,
      teamName: t.teamName,
      track: t.track,
      githubSubmitted: t.githubSubmitted,
      deckSubmitted: t.deckSubmitted,
      status: t.status,
      hasMismatch: t.riskLevel === "Cao",
      hasFullDossier: false,
    }));

    return [...fromDossiers, ...extra].sort((a, b) =>
      a.teamCode.localeCompare(b.teamCode)
    );
  }, []);

  const filteredTeams = useMemo(() => {
    if (statusFilter === "Tất cả") return allTeams;
    return allTeams.filter((t) => t.status === statusFilter);
  }, [allTeams, statusFilter]);

  const submittedFullCount = allTeams.filter(
    (t) => t.githubSubmitted && t.deckSubmitted
  ).length;

  return (
    <div className="space-y-8">
      {/* Clean Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-forge">
            {HACKATHON_EVENT.subtitle}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink">
            Bảng điều phối Hackathon
          </h1>
        </div>

        <div className="inline-flex items-center gap-2 rounded-lg bg-surface border border-hairline px-3.5 py-2 text-xs text-ink-secondary">
          <Clock className="h-3.5 w-3.5 text-forge" />
          <span>Hạn nộp:</span>
          <span className="font-semibold text-ink">{HACKATHON_EVENT.deadline}</span>
        </div>
      </div>

      {/* Role-Specific Strip (only when not BTC) */}
      {role !== "btc" && (
        <div className="rounded-xl bg-forge-soft/70 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-ink">
            {role === "participant" ? (
              <>
                <span className="font-semibold">Đội T-04 (FinPulse VN):</span> Lịch gặp Mentor lúc{" "}
                <span className="font-mono font-semibold">09:30–10:00</span> tại Bàn 01.
              </>
            ) : (
              <>
                <span className="font-semibold">Ban Giám khảo:</span> Đã sẵn sàng 6 phiếu tóm tắt kỹ
                thuật &amp; câu hỏi phản biện trước giờ chấm.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab(role === "participant" ? "scheduler" : "judge", "T-04")}
            className="shrink-0 rounded-lg bg-forge px-3.5 py-2 text-xs font-semibold text-white hover:bg-forge-hover transition-colors"
          >
            {role === "participant" ? "Xem lịch Mentor" : "Mở AI Judge Copilot"}
          </button>
        </div>
      )}

      {/* Minimal 4-Stat Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Thí sinh",
            value: `${HACKATHON_EVENT.totalParticipants}`,
            sub: matchedCount > 0 ? `Đã ghép ${matchedCount} đội lẻ` : "24 thí sinh lẻ",
          },
          {
            label: "Đội thi",
            value: `${HACKATHON_EVENT.teamCount}`,
            sub: "Đủ 4 vai trò",
          },
          {
            label: "Đã nộp đủ bài",
            value: `${submittedFullCount}/${allTeams.length}`,
            sub: "Thiếu 1 Pitch Deck",
          },
          {
            label: "Mentor trực",
            value: `${HACKATHON_EVENT.mentorCount}`,
            sub: "0 xung đột lịch",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-surface border border-hairline px-5 py-4"
          >
            <p className="text-xs text-ink-muted">{kpi.label}</p>
            <p className="mt-1 font-display text-2xl font-bold text-ink">{kpi.value}</p>
            <p className="mt-0.5 text-xs text-ink-secondary">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Simplified 4-Column Team Table */}
      <div className="rounded-2xl bg-surface border border-hairline overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-hairline">
          <h2 className="font-display text-base font-semibold text-ink">
            Tiến độ 12 đội thi
          </h2>
          <div className="inline-flex rounded-lg bg-subtle p-1 text-xs">
            {["Tất cả", "Đã phân tích", "Đang chấm", "Chờ nộp"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-md px-3 py-1 font-medium transition-colors ${
                  statusFilter === st
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-hairline">
          {filteredTeams.map((team) => {
            const savedScore = judgeScores[team.teamCode];
            return (
              <div
                key={team.teamCode}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-3.5 hover:bg-canvas/70 transition-colors"
              >
                {/* Team Name & Track */}
                <div className="flex items-center gap-3.5 min-w-[200px]">
                  <span className="font-mono text-xs font-semibold text-ink-muted w-9">
                    {team.teamCode}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{team.teamName}</p>
                    <p className="text-xs text-ink-muted">{team.track}</p>
                  </div>
                </div>

                {/* Submission Visual Dots */}
                <div className="flex items-center gap-4 text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full ${
                        team.githubSubmitted ? "bg-ok-soft text-ok" : "bg-subtle text-ink-muted"
                      }`}
                    >
                      {team.githubSubmitted ? <Check className="h-2.5 w-2.5" /> : <Minus className="h-2.5 w-2.5" />}
                    </span>
                    GitHub
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full ${
                        team.deckSubmitted ? "bg-ok-soft text-ok" : "bg-signal-soft text-signal"
                      }`}
                    >
                      {team.deckSubmitted ? <Check className="h-2.5 w-2.5" /> : <Minus className="h-2.5 w-2.5" />}
                    </span>
                    Pitch Deck
                  </span>
                </div>

                {/* Status / Risk Pill */}
                <div className="flex items-center gap-2">
                  {team.hasMismatch ? (
                    <span className="rounded-full bg-signal-soft px-2.5 py-0.5 text-xs font-medium text-signal">
                      Cần phản biện
                    </span>
                  ) : (
                    <span className="rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-medium text-ok">
                      {team.status}
                    </span>
                  )}
                  {savedScore !== undefined && (
                    <span className="font-mono text-xs font-semibold text-forge">
                      {savedScore}đ
                    </span>
                  )}
                </div>

                {/* Action */}
                <div className="w-28 text-right">
                  {team.hasFullDossier ? (
                    <button
                      type="button"
                      onClick={() => onNavigateTab("judge", team.teamCode)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-forge hover:text-forge-hover"
                    >
                      Mở phiếu
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <span className="text-xs text-ink-muted">Chờ đồng bộ</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
