"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, FileCode2 } from "lucide-react";

const HERO_SAMPLES = [
  {
    code: "T-04",
    team: "FinPulse VN",
    repo: "finpulse-vn",
    deckClaim: "Slide 6: Dùng Isolation Forest đạt F1 96.2%",
    githubEvidence: "Code thực tế chỉ dùng 4 lệnh if/else ngưỡng tĩnh.",
    filePath: "api/fraud_engine.py:L34",
    verdict: "mismatch" as const,
    question:
      "Đội giải thích thế nào về chênh lệch giữa mô hình trên Slide 6 và luật tĩnh trong fraud_engine.py?",
  },
  {
    code: "T-01",
    team: "MediTriage AI",
    repo: "meditriage-ai",
    deckClaim: "Slide 5: Lớp Red-Flag phát hiện 15 dấu hiệu cấp cứu",
    githubEvidence: "Đã triển khai rule kiểm tra độc lập kèm 18 unit test.",
    filePath: "agents/triage_graph.py:L42",
    verdict: "verified" as const,
    question:
      "3 node LangGraph đang chạy tuần tự (~6.2s), đội tối ưu độ trễ dưới 2 giây bằng cách nào?",
  },
];

export function LandingHeroDossier() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const sample = HERO_SAMPLES[selectedIdx];

  return (
    <div className="rounded-2xl bg-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06),0_12px_32px_rgba(15,23,42,0.05)] border border-hairline">
      {/* Header & Team Toggle */}
      <div className="flex items-center justify-between gap-3 pb-5 border-b border-hairline">
        <span className="text-sm font-semibold text-ink">
          Đối chiếu Slide &amp; GitHub
        </span>
        <div className="inline-flex rounded-lg bg-subtle p-1 text-xs">
          {HERO_SAMPLES.map((item, idx) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                selectedIdx === idx
                  ? "bg-surface text-ink shadow-xs"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.team}
            </button>
          ))}
        </div>
      </div>

      {/* Verdict & Comparison */}
      <div className="py-5 space-y-4">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono text-ink-muted">
            <FileCode2 className="h-3.5 w-3.5" />
            {sample.filePath}
          </span>
          {sample.verdict === "mismatch" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-signal-soft px-2.5 py-0.5 font-semibold text-signal">
              <AlertTriangle className="h-3.5 w-3.5" />
              Cần phản biện
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-0.5 font-semibold text-ok">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Khớp mã nguồn
            </span>
          )}
        </div>

        <div className="space-y-2.5">
          <div className="rounded-xl bg-canvas p-3.5">
            <p className="text-xs font-medium text-ink-muted">Pitch Deck</p>
            <p className="mt-1 text-sm text-ink">{sample.deckClaim}</p>
          </div>
          <div
            className={`rounded-xl p-3.5 ${
              sample.verdict === "mismatch" ? "bg-signal-soft/70" : "bg-ok-soft/70"
            }`}
          >
            <p className="text-xs font-medium text-ink-muted">Mã nguồn GitHub</p>
            <p className="mt-1 text-sm text-ink">{sample.githubEvidence}</p>
          </div>
        </div>

        <div className="rounded-xl bg-forge-soft/70 p-4">
          <p className="text-xs font-semibold text-forge">Gợi ý câu hỏi cho BGK</p>
          <p className="mt-1 text-sm text-ink leading-relaxed">
            “{sample.question}”
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs">
        <span className="text-ink-muted">Phân tích tự động trong ~30 giây</span>
        <Link
          href="/workspace?tab=judge"
          className="font-semibold text-forge hover:text-forge-hover"
        >
          Mở phiếu chấm đầy đủ
        </Link>
      </div>
    </div>
  );
}
