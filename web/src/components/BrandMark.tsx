import React from "react";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-md bg-ink text-white font-display text-sm font-bold tracking-tight"
      >
        HF
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-bold tracking-tight text-ink">
            HackForge AI
          </span>
          <span className="text-[11px] text-ink-muted mt-0.5">
            Điều phối Hackathon &amp; BGK
          </span>
        </span>
      )}
    </span>
  );
}
