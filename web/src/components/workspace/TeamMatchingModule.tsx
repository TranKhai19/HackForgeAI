"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Plus, RotateCcw, Sparkles, Users } from "lucide-react";
import { MatchedTeam, Participant, SkillRole, SkillVector } from "@/types/hackathon";
import { runSmartTeamMatching } from "@/lib/algorithms";

interface TeamMatchingModuleProps {
  soloPool: Participant[];
  matchedTeams: MatchedTeam[];
  matchDurationMs: number | null;
  onAddParticipant: (p: Participant) => void;
  onRunMatching: (teams: MatchedTeam[], durationMs: number) => void;
  onResetMatching: () => void;
}

const ROLE_DOT: Record<SkillRole, string> = {
  Backend: "bg-slate-600",
  "Frontend/AI": "bg-blue-600",
  "UI/UX": "bg-amber-500",
  "Business/Pitching": "bg-emerald-600",
};

export function TeamMatchingModule({
  soloPool,
  matchedTeams,
  matchDurationMs,
  onAddParticipant,
  onRunMatching,
  onResetMatching,
}: TeamMatchingModuleProps) {
  const [roleFilter, setRoleFilter] = useState<string>("Tất cả");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState<SkillRole>("Frontend/AI");
  const [newLevel, setNewLevel] = useState<Participant["level"]>("Khá");
  const [isMatching, setIsMatching] = useState(false);

  const filteredPool = useMemo(() => {
    if (roleFilter === "Tất cả") return soloPool;
    return soloPool.filter((p) => p.primaryRole === roleFilter);
  }, [soloPool, roleFilter]);

  const handleRunMatching = () => {
    setIsMatching(true);
    setTimeout(() => {
      const result = runSmartTeamMatching(soloPool);
      onRunMatching(result.teams, result.durationMs);
      setIsMatching(false);
    }, 350);
  };

  const handleCreateParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const baseScore = newLevel === "Vững" ? 90 : newLevel === "Khá" ? 78 : 65;
    const vector: SkillVector = {
      backend: newRole === "Backend" ? baseScore : 40,
      frontendAi: newRole === "Frontend/AI" ? baseScore : 42,
      uiUx: newRole === "UI/UX" ? baseScore : 38,
      business: newRole === "Business/Pitching" ? baseScore : 44,
    };

    onAddParticipant({
      id: `p-custom-${Date.now()}`,
      name: newName.trim(),
      studentId: `32211${Math.floor(100000 + Math.random() * 899999)}`,
      major: "Khoa học Máy tính",
      primaryRole: newRole,
      level: newLevel,
      skills: [newRole],
      vector,
      isSolo: true,
    });
    setNewName("");
    setShowAddForm(false);
  };

  const avgBalance =
    matchedTeams.length > 0
      ? Math.round(
          matchedTeams.reduce((sum, t) => sum + t.balanceScore, 0) / matchedTeams.length
        )
      : null;

  return (
    <div className="space-y-8">
      {/* Clean Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-forge">BGE-M3 &amp; pgvector</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink">
            Ghép đội cân bằng kỹ năng
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-surface border border-hairline px-3.5 py-2 text-xs font-medium text-ink hover:bg-subtle transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Thêm thí sinh
          </button>

          {matchedTeams.length > 0 && (
            <button
              type="button"
              onClick={onResetMatching}
              className="inline-flex items-center gap-1.5 rounded-lg bg-surface border border-hairline px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại
            </button>
          )}

          <button
            type="button"
            onClick={handleRunMatching}
            disabled={isMatching}
            className="inline-flex items-center gap-1.5 rounded-lg bg-forge px-4 py-2 text-xs font-semibold text-white hover:bg-forge-hover disabled:opacity-60 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {isMatching ? "Đang ghép đội..." : `Ghép ${soloPool.length} thí sinh lẻ`}
          </button>
        </div>
      </div>

      {/* Inline Add Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateParticipant}
          className="rounded-xl bg-surface border border-hairline p-4 flex flex-wrap gap-3 items-end"
        >
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Họ và tên
            </label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Ví dụ: Trần Minh Đức"
              className="w-full rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Vai trò
            </label>
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value as SkillRole)}
              className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
            >
              <option value="Backend">Backend</option>
              <option value="Frontend/AI">Frontend/AI</option>
              <option value="UI/UX">UI/UX</option>
              <option value="Business/Pitching">Business/Pitching</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1">
              Trình độ
            </label>
            <select
              value={newLevel}
              onChange={(e) => setNewLevel(e.target.value as Participant["level"])}
              className="rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
            >
              <option value="Vững">Vững</option>
              <option value="Khá">Khá</option>
              <option value="Cơ bản">Cơ bản</option>
            </select>
          </div>
          <button
            type="submit"
            className="rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Thêm vào danh sách
          </button>
        </form>
      )}

      {/* Result Banner */}
      {matchedTeams.length > 0 && (
        <div className="rounded-xl bg-ok-soft px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="inline-flex items-center gap-2 font-medium text-ok">
            <CheckCircle2 className="h-4 w-4" />
            Đã ghép {soloPool.length} thí sinh thành {matchedTeams.length} đội cân bằng trong{" "}
            {matchDurationMs ? `${(matchDurationMs / 1000).toFixed(2)}s` : "< 1s"}
          </span>
          <span className="font-mono text-xs font-semibold text-ink">
            Độ cân bằng TB: {avgBalance}/100
          </span>
        </div>
      )}

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Compact Solo Pool */}
        <div className="lg:col-span-4 rounded-2xl bg-surface border border-hairline overflow-hidden">
          <div className="p-4 border-b border-hairline space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-ink">
                Thí sinh lẻ ({soloPool.length})
              </h2>
            </div>
            <div className="flex flex-wrap gap-1">
              {(["Tất cả", "Backend", "Frontend/AI", "UI/UX", "Business/Pitching"] as const).map(
                (r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleFilter(r)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      roleFilter === r
                        ? "bg-ink text-white"
                        : "text-ink-muted hover:bg-subtle hover:text-ink"
                    }`}
                  >
                    {r === "Business/Pitching" ? "Business" : r}
                  </button>
                )
              )}
            </div>
          </div>

          <ul className="divide-y divide-hairline max-h-[520px] overflow-y-auto">
            {filteredPool.map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between gap-3 px-4 py-3 text-xs hover:bg-canvas/70"
              >
                <div className="min-w-0">
                  <p className="font-medium text-ink truncate">{p.name}</p>
                  <p className="text-[11px] text-ink-muted">{p.level}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 shrink-0 text-ink-secondary font-medium">
                  <span className={`h-2 w-2 rounded-full ${ROLE_DOT[p.primaryRole]}`} />
                  {p.primaryRole === "Business/Pitching" ? "Business" : p.primaryRole}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Clean Team Cards */}
        <div className="lg:col-span-8">
          {matchedTeams.length === 0 ? (
            <div className="rounded-2xl bg-surface border border-hairline p-12 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-forge-soft text-forge">
                <Users className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-base font-bold text-ink">
                  Sẵn sàng ghép đội tự động
                </h3>
                <p className="mx-auto max-w-sm text-sm text-ink-secondary">
                  Thuật toán sẽ chia đều 4 vai trò Backend, Frontend/AI, UI/UX và Business vào từng
                  đội.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRunMatching}
                className="inline-flex items-center gap-1.5 rounded-lg bg-forge px-5 py-2.5 text-sm font-semibold text-white hover:bg-forge-hover transition-colors"
              >
                <Sparkles className="h-4 w-4" />
                Chạy ghép đội ngay
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchedTeams.map((team) => (
                <div
                  key={team.id}
                  className="rounded-2xl bg-surface border border-hairline p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-mono text-xs text-ink-muted">{team.code}</span>
                      <h3 className="font-display text-base font-bold text-ink">
                        {team.name}
                      </h3>
                    </div>
                    <span className="rounded-full bg-ok-soft px-3 py-1 font-mono text-xs font-bold text-ok">
                      {team.balanceScore}%
                    </span>
                  </div>

                  {/* Clean 4-bar visual balance */}
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {[
                      { label: "BE", val: team.avgVector.backend, color: "bg-slate-600" },
                      { label: "AI/FE", val: team.avgVector.frontendAi, color: "bg-blue-600" },
                      { label: "UI/UX", val: team.avgVector.uiUx, color: "bg-amber-500" },
                      { label: "Biz", val: team.avgVector.business, color: "bg-emerald-600" },
                    ].map((axis) => (
                      <div key={axis.label} className="space-y-1">
                        <div className="h-1.5 w-full rounded-full bg-subtle overflow-hidden">
                          <div
                            className={`h-full rounded-full ${axis.color}`}
                            style={{ width: `${axis.val}%` }}
                          />
                        </div>
                        <p className="text-[11px] text-ink-muted flex justify-between">
                          <span>{axis.label}</span>
                          <span className="font-mono">{axis.val}</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Clean 4-member list */}
                  <ul className="space-y-2 pt-2 border-t border-hairline">
                    {team.members.map((m) => (
                      <li key={m.id} className="flex items-center justify-between text-xs">
                        <span className="font-medium text-ink">{m.name}</span>
                        <span className="inline-flex items-center gap-1.5 text-ink-muted">
                          <span className={`h-1.5 w-1.5 rounded-full ${ROLE_DOT[m.primaryRole]}`} />
                          {m.primaryRole === "Business/Pitching" ? "Business" : m.primaryRole}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
