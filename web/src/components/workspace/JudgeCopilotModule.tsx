"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FileCode2,
  GitCommitHorizontal,
  Globe,
  Loader2,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { SUBMISSION_DOSSIERS } from "@/data/hackathonData";
import { SubmissionDossier } from "@/types/hackathon";

interface JudgeCopilotModuleProps {
  initialTeamCode?: string;
  canScore?: boolean;
  geminiApiKey: string;
  githubToken: string;
  onOpenApiModal: () => void;
  onSaveScore: (teamCode: string, totalScore: number) => void;
  savedScores: Record<string, number>;
}

type DossierTab = "summary" | "crosscheck" | "questions";

export function JudgeCopilotModule({
  initialTeamCode,
  canScore = true,
  geminiApiKey,
  githubToken,
  onOpenApiModal,
  onSaveScore,
  savedScores,
}: JudgeCopilotModuleProps) {
  const [dossiers, setDossiers] = useState<SubmissionDossier[]>(SUBMISSION_DOSSIERS);
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialTeamCode) {
      const found = SUBMISSION_DOSSIERS.find((d) => d.teamCode === initialTeamCode);
      if (found) return found.id;
    }
    return SUBMISSION_DOSSIERS[0].id;
  });
  const [activeSubTab, setActiveSubTab] = useState<DossierTab>("crosscheck");

  // Live GitHub + Pitch Deck analyzer modal state
  const [showLiveModal, setShowLiveModal] = useState(false);
  const [liveGithubUrl, setLiveGithubUrl] = useState("https://github.com/vercel/next.js");
  const [liveTeamName, setLiveTeamName] = useState("Đội Demo Trực tiếp");
  const [livePitchText, setLivePitchText] = useState(
    "Slide 5: Hệ thống sử dụng kiến trúc Multi-Agent AI với RAG truy xuất tài liệu thời gian thực và kiểm thử tự động đầy đủ."
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [lastEngineUsed, setLastEngineUsed] = useState<string | null>(null);

  // Judge interaction state
  const [askedQuestions, setAskedQuestions] = useState<Record<string, boolean>>({});

  const activeDossier = useMemo(
    () => dossiers.find((d) => d.id === selectedId) || dossiers[0],
    [dossiers, selectedId]
  );

  // Rubric sliders per dossier
  const [rubricMap, setRubricMap] = useState<
    Record<string, { technical: number; aiDepth: number; uxProduct: number; feasibility: number }>
  >(() => {
    const init: Record<
      string,
      { technical: number; aiDepth: number; uxProduct: number; feasibility: number }
    > = {};
    SUBMISSION_DOSSIERS.forEach((d) => {
      init[d.id] = { ...d.defaultScores };
    });
    return init;
  });

  const currentRubric = rubricMap[activeDossier.id] || activeDossier.defaultScores;
  const weightedTotal = Math.round(
    currentRubric.technical * 0.3 +
      currentRubric.aiDepth * 0.3 +
      currentRubric.uxProduct * 0.2 +
      currentRubric.feasibility * 0.2
  );

  const updateCriterion = (
    key: "technical" | "aiDepth" | "uxProduct" | "feasibility",
    val: number
  ) => {
    setRubricMap((prev) => ({
      ...prev,
      [activeDossier.id]: {
        ...(prev[activeDossier.id] || activeDossier.defaultScores),
        [key]: val,
      },
    }));
  };

  const handleLiveAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setAnalyzeError(null);
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          githubUrl: liveGithubUrl,
          teamName: liveTeamName,
          pitchDeckText: livePitchText,
          geminiApiKey: geminiApiKey || undefined,
          githubToken: githubToken || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Phân tích kho mã nguồn thất bại.");
      }

      const newDossier = data.dossier as SubmissionDossier;
      setDossiers((prev) => [newDossier, ...prev]);
      setSelectedId(newDossier.id);
      setRubricMap((prev) => ({ ...prev, [newDossier.id]: { ...newDossier.defaultScores } }));
      setLastEngineUsed(
        data.engineUsed === "gemini-live"
          ? "Đã phân tích trực tiếp bằng GitHub REST API + Gemini 2.5 Flash"
          : "Đã quét trực tiếp GitHub REST API (chế độ phân tích cấu trúc cục bộ)"
      );
      setActiveSubTab("crosscheck");
      setShowLiveModal(false);
    } catch (err) {
      setAnalyzeError(
        err instanceof Error ? err.message : "Đã xảy ra lỗi khi gọi máy chủ phân tích."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const mismatchCount = activeDossier.crossChecks.filter((c) => c.verdict === "mismatch").length;

  return (
    <div className="space-y-6">
      {/* Clean Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-forge">Pre-Judge Analyzer</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink">
            AI Judge Copilot
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenApiModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-surface border border-hairline px-3.5 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-ok" />
            {geminiApiKey ? "Gemini: Đã kết nối" : "Cấu hình API"}
          </button>

          <button
            type="button"
            onClick={() => setShowLiveModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-forge px-4 py-2 text-xs font-semibold text-white hover:bg-forge-hover transition-colors"
          >
            <Globe className="h-3.5 w-3.5" />
            Quét GitHub Repo thật
          </button>
        </div>
      </div>

      {lastEngineUsed && (
        <div className="rounded-xl bg-ok-soft px-4 py-3 text-xs font-medium text-ok flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{lastEngineUsed}</span>
        </div>
      )}

      {/* Main Split: Compact Team Selector (left) + 3-Tab Single-Frame Dossier (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Team List */}
        <div className="lg:col-span-3 rounded-2xl bg-surface border border-hairline overflow-hidden">
          <div className="px-4 py-3 border-b border-hairline">
            <h2 className="text-xs font-semibold text-ink-muted">
              Chọn đội thi ({dossiers.length})
            </h2>
          </div>
          <div className="divide-y divide-hairline">
            {dossiers.map((d) => {
              const hasMismatch = d.crossChecks.some((c) => c.verdict === "mismatch");
              const isSelected = d.id === activeDossier.id;
              const scoreSaved = savedScores[d.teamCode];
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedId(d.id)}
                  className={`w-full px-4 py-3.5 text-left transition-colors ${
                    isSelected ? "bg-forge-soft/70" : "hover:bg-canvas"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        isSelected ? "text-forge" : "text-ink"
                      }`}
                    >
                      {d.teamCode} {d.teamName}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        hasMismatch ? "bg-amber-500" : "bg-emerald-500"
                      }`}
                      title={hasMismatch ? "Có chênh lệch Slide–Code" : "Khớp mã nguồn"}
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-ink-muted">
                    <span>{d.track}</span>
                    {scoreSaved !== undefined && (
                      <span className="font-mono font-semibold text-ok">{scoreSaved}đ</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Single Clean Card with 3 Tabs */}
        <div className="lg:col-span-9 rounded-2xl bg-surface border border-hairline overflow-hidden">
          {/* Team Header + Compact Meta */}
          <div className="p-6 border-b border-hairline space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-ink">
                  {activeDossier.projectName}
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                  <a
                    href={activeDossier.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-forge hover:underline font-mono"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    {activeDossier.githubUrl.replace("https://github.com/", "")}
                  </a>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <GitCommitHorizontal className="h-3.5 w-3.5" />
                    {activeDossier.commitCount} commits
                  </span>
                  <span>{activeDossier.primaryStack.slice(0, 3).join(", ")}</span>
                </div>
              </div>

              <div className="text-right">
                <p className="font-display text-2xl font-bold text-ink">
                  {weightedTotal}
                  <span className="text-xs font-normal text-ink-muted">/100</span>
                </p>
                <p className="text-[11px] text-ink-muted">Điểm tạm tính</p>
              </div>
            </div>

            {/* 3 Clean Sub-Tabs */}
            <div className="inline-flex rounded-lg bg-subtle p-1 text-xs">
              <button
                type="button"
                onClick={() => setActiveSubTab("crosscheck")}
                className={`rounded-md px-3.5 py-1.5 font-semibold transition-colors ${
                  activeSubTab === "crosscheck"
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Đối chiếu Slide – Code
                {mismatchCount > 0 && (
                  <span className="ml-1.5 rounded-full bg-signal-soft px-1.5 py-0.5 text-[10px] text-signal">
                    {mismatchCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveSubTab("summary")}
                className={`rounded-md px-3.5 py-1.5 font-semibold transition-colors ${
                  activeSubTab === "summary"
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Tóm tắt &amp; Rủi ro
              </button>
              <button
                type="button"
                onClick={() => setActiveSubTab("questions")}
                className={`rounded-md px-3.5 py-1.5 font-semibold transition-colors ${
                  activeSubTab === "questions"
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Câu hỏi &amp; Chấm điểm ({activeDossier.questions.length})
              </button>
            </div>
          </div>

          {/* TAB 1: Cross-Check Slide vs Code */}
          {activeSubTab === "crosscheck" && (
            <div className="p-6 space-y-4">
              {activeDossier.crossChecks.map((item) => (
                <div key={item.id} className="rounded-xl bg-canvas p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink">{item.slideRef}</span>
                    {item.verdict === "mismatch" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-signal-soft px-2.5 py-0.5 text-xs font-semibold text-signal">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Phát hiện chênh lệch
                      </span>
                    ) : item.verdict === "partial" ? (
                      <span className="rounded-full bg-subtle px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                        Hoàn thiện một phần
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-semibold text-ok">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Khớp mã nguồn
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-lg bg-surface p-3.5">
                      <p className="text-xs font-medium text-ink-muted">Lời hứa trên Pitch Deck</p>
                      <p className="mt-1 text-sm text-ink">{item.deckClaim}</p>
                    </div>
                    <div
                      className={`rounded-lg p-3.5 ${
                        item.verdict === "mismatch"
                          ? "bg-signal-soft/80"
                          : item.verdict === "verified"
                          ? "bg-ok-soft/70"
                          : "bg-surface"
                      }`}
                    >
                      <p className="text-xs font-medium text-ink-muted">Bằng chứng trong GitHub</p>
                      <p className="mt-1 text-sm text-ink">{item.githubEvidence}</p>
                      <p className="mt-1.5 font-mono text-xs text-ink-muted">{item.filePath}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: Summary & Risks */}
          {activeSubTab === "summary" && (
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-xs font-semibold text-ink-muted mb-2">
                  Tóm tắt kỹ thuật 1 trang
                </h3>
                <p className="text-sm leading-relaxed text-ink">
                  {activeDossier.executiveSummary}
                </p>
                <p className="mt-2 text-sm text-ink-secondary">
                  {activeDossier.architectureNotes}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-canvas p-4 space-y-2">
                  <p className="text-xs font-semibold text-ink">Cây thư mục cốt lõi đã lọc</p>
                  <ul className="space-y-1.5 font-mono text-xs text-ink-secondary">
                    {activeDossier.repoTreeSummary.map((line) => (
                      <li key={line} className="truncate">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-signal-soft/60 p-4 space-y-2">
                  <p className="text-xs font-semibold text-signal flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Điểm rủi ro cần lưu ý
                  </p>
                  <ul className="space-y-2 text-xs text-ink-secondary">
                    {activeDossier.riskFlags.map((flag) => (
                      <li key={flag} className="leading-relaxed">
                        • {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Questions & Direct Scoring */}
          {activeSubTab === "questions" && (
            <div className="p-6 space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span>Đánh dấu các câu hỏi đã dùng khi phản biện</span>
                  <span className="font-mono">
                    {activeDossier.questions.filter((q) => askedQuestions[q.id]).length}/
                    {activeDossier.questions.length} đã hỏi
                  </span>
                </div>

                {activeDossier.questions.map((q) => {
                  const isAsked = Boolean(askedQuestions[q.id]);
                  return (
                    <label
                      key={q.id}
                      className={`flex items-start gap-3 rounded-xl p-4 cursor-pointer transition-colors ${
                        isAsked ? "bg-canvas opacity-65" : "bg-canvas hover:bg-subtle/70"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isAsked}
                        onChange={() =>
                          setAskedQuestions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="mt-1 h-4 w-4 rounded border-strong text-forge focus:ring-forge"
                      />
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="font-semibold text-forge">{q.category}</span>
                          <span className="text-ink-muted font-mono">{q.evidenceAnchor}</span>
                        </div>
                        <p
                          className={`text-sm leading-relaxed text-ink ${
                            isAsked ? "line-through" : ""
                          }`}
                        >
                          {q.question}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Compact Scoring Footer — Only editable by Judge */}
              {canScore ? (
                <div className="rounded-xl bg-canvas p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(
                      [
                        { key: "technical", label: "Kỹ thuật & Mã nguồn (30%)" },
                        { key: "aiDepth", label: "Ứng dụng AI (30%)" },
                        { key: "uxProduct", label: "Sản phẩm & UX (20%)" },
                        { key: "feasibility", label: "Thực thi & Bảo mật (20%)" },
                      ] as const
                    ).map((crit) => (
                      <div key={crit.key} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-ink-secondary">{crit.label}</span>
                          <span className="font-mono font-semibold text-ink">
                            {currentRubric[crit.key]}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={40}
                          max={100}
                          value={currentRubric[crit.key]}
                          onChange={(e) => updateCriterion(crit.key, Number(e.target.value))}
                          className="w-full accent-forge"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-hairline">
                    <span className="text-xs text-ink-muted">
                      {savedScores[activeDossier.teamCode] !== undefined
                        ? `Đã lưu điểm: ${savedScores[activeDossier.teamCode]}/100`
                        : "BGK xác nhận điểm sau khi phản biện"}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSaveScore(activeDossier.teamCode, weightedTotal)}
                      className="rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      Lưu điểm ({weightedTotal}đ)
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-canvas px-4 py-3 text-xs text-ink-muted flex items-center justify-between">
                  <span>
                    Chế độ xem của Ban Tổ chức — Chỉ tài khoản <strong>BGK &amp; Mentor</strong> mới có quyền nhập và lưu điểm chấm.
                  </span>
                  {savedScores[activeDossier.teamCode] !== undefined && (
                    <span className="font-mono font-semibold text-ink">
                      Điểm BGK: {savedScores[activeDossier.teamCode]}/100
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Live GitHub Analyzer Modal */}
      {showLiveModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleLiveAnalyze}
            className="w-full max-w-lg rounded-2xl bg-surface p-6 shadow-xl border border-hairline space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-ink">
                  Quét trực tiếp kho GitHub &amp; Pitch Deck
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {geminiApiKey
                    ? "Đang dùng GitHub REST API + Gemini 2.5 Flash"
                    : "Đang dùng GitHub REST API + bộ phân tích cục bộ"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLiveModal(false)}
                className="rounded-lg p-1 text-ink-muted hover:bg-subtle"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  URL GitHub Repository
                </label>
                <input
                  type="url"
                  required
                  value={liveGithubUrl}
                  onChange={(e) => setLiveGithubUrl(e.target.value)}
                  className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Tên đội thi
                </label>
                <input
                  type="text"
                  value={liveTeamName}
                  onChange={(e) => setLiveTeamName(e.target.value)}
                  className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Trích đoạn cam kết trên Pitch Deck
                </label>
                <textarea
                  rows={3}
                  value={livePitchText}
                  onChange={(e) => setLivePitchText(e.target.value)}
                  className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
                />
              </div>
            </div>

            {analyzeError && (
              <p className="rounded-lg bg-danger-soft px-3 py-2 text-xs font-medium text-danger">
                {analyzeError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowLiveModal(false)}
                className="rounded-lg px-3.5 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isAnalyzing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-forge px-4 py-2 text-xs font-semibold text-white hover:bg-forge-hover disabled:opacity-60"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Đang phân tích...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    Bắt đầu quét
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
