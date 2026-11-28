"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  MapPin,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { INITIAL_SCHEDULE, MENTORS } from "@/data/hackathonData";
import { runLocalReschedule } from "@/lib/algorithms";
import { ScheduleSlot } from "@/types/hackathon";

const MENTOR_TIME_ROWS = [
  "09:00–09:30",
  "09:30–10:00",
  "10:00–10:30",
  "10:30–11:00",
  "11:00–11:30",
];

const PITCHING_TIME_ROWS = [
  "14:00–14:15",
  "14:15–14:30",
  "14:30–14:45",
];

export function SchedulerModule() {
  const [schedule, setSchedule] = useState<ScheduleSlot[]>(INITIAL_SCHEDULE);
  const [viewMode, setViewMode] = useState<"mentor" | "pitching">("mentor");
  const [logMessage, setLogMessage] = useState<string | null>(null);

  const conflictedSlot = schedule.find((s) => s.status === "conflict");
  const visibleSlots = schedule.filter((s) => s.type === viewMode);

  const timeRows = useMemo(() => {
    const base = viewMode === "mentor" ? [...MENTOR_TIME_ROWS] : [...PITCHING_TIME_ROWS];
    visibleSlots.forEach((s) => {
      if (!base.includes(s.timeRange)) base.push(s.timeRange);
    });
    return base.sort();
  }, [viewMode, visibleSlots]);

  const handleSimulateConflict = () => {
    setViewMode("mentor");
    setSchedule((prev) =>
      prev.map((slot) =>
        slot.id === "sch-m3"
          ? {
              ...slot,
              status: "conflict",
              rescheduleNote: "TS. Nguyễn Đức Mẫn báo bận đột xuất khung 09:30–10:00",
            }
          : slot
      )
    );
    setLogMessage(
      "Phát hiện xung đột lúc 09:30–10:00 (đội T-04 FinPulse VN). Nhấn “Xếp lại lịch cục bộ” để tự điều phối."
    );
  };

  const handleLocalReschedule = () => {
    if (!conflictedSlot) return;
    const mentorsWithBlock = MENTORS.map((m) =>
      m.id === conflictedSlot.mentorId
        ? { ...m, blockedSlot: conflictedSlot.timeRange }
        : m
    );
    const result = runLocalReschedule(schedule, conflictedSlot.id, mentorsWithBlock);
    setSchedule(result.updatedSlots);
    setLogMessage(result.summary);
  };

  const handleReset = () => {
    setSchedule(INITIAL_SCHEDULE);
    setLogMessage(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-forge">Auto-Scheduler</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink">
            Lịch Mentor &amp; Pitching theo khung giờ
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSimulateConflict}
            disabled={Boolean(conflictedSlot)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-signal-soft px-3.5 py-2 text-xs font-semibold text-signal hover:bg-amber-100 disabled:opacity-45 transition-colors"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Mô phỏng Mentor đổi giờ
          </button>

          <button
            type="button"
            onClick={handleLocalReschedule}
            disabled={!conflictedSlot}
            className="inline-flex items-center gap-1.5 rounded-lg bg-forge px-3.5 py-2 text-xs font-semibold text-white hover:bg-forge-hover disabled:opacity-40 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Xếp lại lịch cục bộ
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg bg-surface border border-hairline px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Khôi phục
          </button>
        </div>
      </div>

      {/* Status Toast Banner */}
      {logMessage && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2.5 ${
            conflictedSlot
              ? "bg-signal-soft text-signal"
              : "bg-ok-soft text-ok"
          }`}
        >
          {conflictedSlot ? (
            <AlertTriangle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          <span>{logMessage}</span>
        </div>
      )}

      {/* Mode Tabs */}
      <div className="inline-flex rounded-lg bg-subtle p-1 text-xs">
        <button
          type="button"
          onClick={() => setViewMode("mentor")}
          className={`rounded-md px-3.5 py-1.5 font-semibold transition-colors ${
            viewMode === "mentor"
              ? "bg-surface text-ink shadow-xs"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          Lịch Mentor ({schedule.filter((s) => s.type === "mentor").length} phiên)
        </button>
        <button
          type="button"
          onClick={() => setViewMode("pitching")}
          className={`rounded-md px-3.5 py-1.5 font-semibold transition-colors ${
            viewMode === "pitching"
              ? "bg-surface text-ink shadow-xs"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          Lịch Pitching ({schedule.filter((s) => s.type === "pitching").length} phiên)
        </button>
      </div>

      {/* Visual Time-Grid */}
      <div className="rounded-2xl bg-surface border border-hairline divide-y divide-hairline overflow-hidden">
        {timeRows.map((timeRange) => {
          const rowSlots = visibleSlots.filter((s) => s.timeRange === timeRange);
          return (
            <div
              key={timeRange}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 p-5 items-start"
            >
              {/* Time Column */}
              <div className="md:col-span-2 pt-1">
                <span className="font-mono text-sm font-semibold text-ink">
                  {timeRange}
                </span>
              </div>

              {/* Cards in this time slot */}
              <div className="md:col-span-10">
                {rowSlots.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-hairline px-4 py-3 text-xs text-ink-muted">
                    Khung giờ dự phòng còn trống (sẵn sàng cho Local Reschedule)
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {rowSlots.map((slot) => (
                      <div
                        key={slot.id}
                        className={`rounded-xl p-4 transition-all ${
                          slot.status === "conflict"
                            ? "bg-signal-soft ring-1 ring-amber-300"
                            : slot.status === "rescheduled"
                            ? "bg-ok-soft ring-1 ring-emerald-300"
                            : "bg-canvas"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-forge">
                              {slot.teamCode}
                            </span>
                            <span className="text-sm font-semibold text-ink">
                              {slot.teamName}
                            </span>
                          </div>
                          {slot.status === "conflict" ? (
                            <span className="rounded-full bg-amber-200/70 px-2 py-0.5 text-[11px] font-semibold text-signal">
                              Xung đột giờ
                            </span>
                          ) : slot.status === "rescheduled" ? (
                            <span className="rounded-full bg-emerald-200/70 px-2 py-0.5 text-[11px] font-semibold text-ok">
                              Đã chuyển cục bộ
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                              <MapPin className="h-3 w-3" />
                              {slot.room}
                            </span>
                          )}
                        </div>

                        {viewMode === "mentor" && (
                          <p className="mt-1.5 text-xs font-medium text-ink-secondary">
                            {slot.mentorName}
                            <span className="text-ink-muted"> — {slot.mentorSpecialty}</span>
                          </p>
                        )}

                        <p className="mt-1 text-xs text-ink-muted line-clamp-1">
                          {slot.topic}
                        </p>

                        {slot.rescheduleNote && (
                          <p
                            className={`mt-2 text-[11px] font-medium ${
                              slot.status === "conflict" ? "text-signal" : "text-ok"
                            }`}
                          >
                            {slot.rescheduleNote}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
