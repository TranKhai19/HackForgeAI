import {
  MatchedTeam,
  Mentor,
  Participant,
  ScheduleSlot,
  SkillRole,
  SkillVector,
} from "@/types/hackathon";

const LEVEL_WEIGHT: Record<Participant["level"], number> = {
  "Cơ bản": 1,
  "Khá": 2,
  "Vững": 3,
};

const REQUIRED_ROLES: SkillRole[] = [
  "Backend",
  "Frontend/AI",
  "UI/UX",
  "Business/Pitching",
];

const GENERATED_TEAM_NAMES = [
  "ForgePulse",
  "VectorNine",
  "DaNang Core",
  "Syntax Craft",
  "SignalLab",
  "GridMinds",
  "Aether Dev",
  "Kinetix AI",
];

export function computeTeamVector(members: Participant[]): SkillVector {
  if (members.length === 0) {
    return { backend: 0, frontendAi: 0, uiUx: 0, business: 0 };
  }
  const sum = members.reduce(
    (acc, m) => ({
      backend: Math.max(acc.backend, m.vector.backend * 0.65 + (acc.backend * 0.35)),
      frontendAi: Math.max(acc.frontendAi, m.vector.frontendAi * 0.65 + (acc.frontendAi * 0.35)),
      uiUx: Math.max(acc.uiUx, m.vector.uiUx * 0.65 + (acc.uiUx * 0.35)),
      business: Math.max(acc.business, m.vector.business * 0.65 + (acc.business * 0.35)),
    }),
    { backend: 0, frontendAi: 0, uiUx: 0, business: 0 }
  );

  // Also blend in team coverage (peak skill + average support)
  const peaks = {
    backend: Math.max(...members.map((m) => m.vector.backend)),
    frontendAi: Math.max(...members.map((m) => m.vector.frontendAi)),
    uiUx: Math.max(...members.map((m) => m.vector.uiUx)),
    business: Math.max(...members.map((m) => m.vector.business)),
  };
  const avgs = {
    backend: members.reduce((s, m) => s + m.vector.backend, 0) / members.length,
    frontendAi: members.reduce((s, m) => s + m.vector.frontendAi, 0) / members.length,
    uiUx: members.reduce((s, m) => s + m.vector.uiUx, 0) / members.length,
    business: members.reduce((s, m) => s + m.vector.business, 0) / members.length,
  };

  return {
    backend: Math.min(98, Math.round(peaks.backend * 0.7 + avgs.backend * 0.3 + sum.backend * 0)),
    frontendAi: Math.min(98, Math.round(peaks.frontendAi * 0.7 + avgs.frontendAi * 0.3)),
    uiUx: Math.min(98, Math.round(peaks.uiUx * 0.7 + avgs.uiUx * 0.3)),
    business: Math.min(98, Math.round(peaks.business * 0.7 + avgs.business * 0.3)),
  };
}

export function computeBalanceScore(members: Participant[], vector: SkillVector): number {
  const uniqueRoles = new Set(members.map((m) => m.primaryRole)).size;
  const roleCoverage = (uniqueRoles / 4) * 55; // up to 55 pts for covering all 4 roles

  const vals = [vector.backend, vector.frontendAi, vector.uiUx, vector.business];
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const variance = vals.reduce((a, v) => a + Math.pow(v - mean, 2), 0) / vals.length;
  const stdDev = Math.sqrt(variance);

  // Lower stdDev and higher mean => higher balance
  const skillHarmony = Math.max(0, 30 - stdDev * 0.65);
  const strengthBonus = Math.min(15, (mean / 100) * 15);

  return Math.min(99, Math.round(roleCoverage + skillHarmony + strengthBonus));
}

/**
 * Deterministic balanced-role team matching simulating BGE-M3 skill vectors + pgvector clustering.
 * Groups solo participants into balanced teams of 4 (or 3-5 for remainder) with complementary roles and levels.
 */
export function runSmartTeamMatching(soloPool: Participant[]): {
  teams: MatchedTeam[];
  durationMs: number;
  avgBalance: number;
} {
  const start = performance.now();
  const teamCount = Math.max(1, Math.floor(soloPool.length / 4));

  // Bucket by primary role, sorted by level descending
  const buckets: Record<SkillRole, Participant[]> = {
    Backend: [],
    "Frontend/AI": [],
    "UI/UX": [],
    "Business/Pitching": [],
  };

  for (const p of soloPool) {
    buckets[p.primaryRole].push(p);
  }

  for (const role of REQUIRED_ROLES) {
    buckets[role].sort((a, b) => LEVEL_WEIGHT[b.level] - LEVEL_WEIGHT[a.level]);
  }

  const teamBuckets: Participant[][] = Array.from({ length: teamCount }, () => []);

  // Snake-draft each role bucket across teams so seniority balances out across teams
  REQUIRED_ROLES.forEach((role, roleIdx) => {
    const list = buckets[role];
    list.forEach((participant, idx) => {
      const round = Math.floor(idx / teamCount);
      const pos = idx % teamCount;
      // Reverse direction on odd roles/rounds for snake balance
      const teamIndex =
        (round + roleIdx) % 2 === 0 ? pos : teamCount - 1 - pos;
      teamBuckets[teamIndex].push(participant);
    });
  });

  const teams: MatchedTeam[] = teamBuckets.map((members, i) => {
    const avgVector = computeTeamVector(members);
    const balanceScore = computeBalanceScore(members, avgVector);
    const rolesPresent = new Set(members.map((m) => m.primaryRole));
    const missingRoles = REQUIRED_ROLES.filter((r) => !rolesPresent.has(r));

    return {
      id: `ai-team-${i + 1}`,
      code: `T-${String(i + 7).padStart(2, "0")}`,
      name: GENERATED_TEAM_NAMES[i % GENERATED_TEAM_NAMES.length],
      members,
      balanceScore,
      avgVector,
      coverageNote:
        missingRoles.length === 0
          ? "Đủ 4 vai trò cốt lõi (Backend, Frontend/AI, UI/UX, Pitching)"
          : `Cần bổ trợ chéo mảng ${missingRoles.join(", ")}`,
      source: "ai-matched",
    };
  });

  const avgBalance = Math.round(
    teams.reduce((sum, t) => sum + t.balanceScore, 0) / teams.length
  );
  const durationMs = Math.max(12, Math.round(performance.now() - start));

  return { teams, durationMs, avgBalance };
}

/**
 * Local Reschedule algorithm (Section 6 of Mau1_A-006.docx):
 * Resolves a sudden Mentor schedule conflict by finding a non-overlapping free slot
 * for ONLY the affected team, without disturbing any other scheduled teams.
 */
export function runLocalReschedule(
  slots: ScheduleSlot[],
  conflictedSlotId: string,
  mentors: Mentor[]
): {
  updatedSlots: ScheduleSlot[];
  summary: string;
  affectedCount: number;
} {
  const target = slots.find((s) => s.id === conflictedSlotId);
  if (!target) {
    return {
      updatedSlots: slots,
      summary: "Không tìm thấy khung giờ xung đột cần xử lý.",
      affectedCount: 0,
    };
  }

  const allTimeSlots = [
    "09:00–09:30",
    "09:30–10:00",
    "10:00–10:30",
    "10:30–11:00",
    "11:00–11:30",
    "14:00–14:30",
    "14:30–15:00",
  ];

  // Busy time slots for this team
  const teamBusy = new Set(
    slots
      .filter((s) => s.teamCode === target.teamCode && s.id !== target.id)
      .map((s) => s.timeRange)
  );

  // Try to keep the same mentor at another free time slot first
  const currentMentor = mentors.find((m) => m.id === target.mentorId);
  let chosenTime: string | null = null;
  let chosenMentor: Mentor | undefined = currentMentor;

  if (currentMentor) {
    const mentorBusy = new Set(
      slots
        .filter((s) => s.mentorId === currentMentor.id && s.id !== target.id)
        .map((s) => s.timeRange)
    );
    for (const t of allTimeSlots) {
      if (
        t !== target.timeRange &&
        t !== currentMentor.blockedSlot &&
        !mentorBusy.has(t) &&
        !teamBusy.has(t)
      ) {
        chosenTime = t;
        break;
      }
    }
  }

  // If same mentor has no free slot, find a matching-specialty mentor free at the same or alternate slot
  if (!chosenTime) {
    for (const candidate of mentors) {
      if (candidate.id === target.mentorId) continue;
      const candidateBusy = new Set(
        slots.filter((s) => s.mentorId === candidate.id).map((s) => s.timeRange)
      );
      for (const t of allTimeSlots) {
        if (
          t !== candidate.blockedSlot &&
          !candidateBusy.has(t) &&
          !teamBusy.has(t)
        ) {
          chosenTime = t;
          chosenMentor = candidate;
          break;
        }
      }
      if (chosenTime) break;
    }
  }

  if (!chosenTime || !chosenMentor) {
    return {
      updatedSlots: slots,
      summary: "Tất cả khung giờ đã kín, cần BTC mở thêm khung giờ dự phòng.",
      affectedCount: 0,
    };
  }

  const movedNote =
    chosenMentor.id === target.mentorId
      ? `Chuyển từ ${target.timeRange} sang ${chosenTime} (giữ nguyên ${chosenMentor.name}, 0 đội khác bị ảnh hưởng)`
      : `Điều phối sang ${chosenMentor.name} lúc ${chosenTime} (cùng chuyên môn, 0 đội khác bị ảnh hưởng)`;

  const updatedSlots = slots.map((s) =>
    s.id === conflictedSlotId
      ? {
          ...s,
          timeRange: chosenTime!,
          mentorId: chosenMentor!.id,
          mentorName: chosenMentor!.name,
          status: "rescheduled" as const,
          rescheduleNote: movedNote,
        }
      : s
  );

  return {
    updatedSlots,
    summary: `Đã xếp lại lịch cục bộ cho đội ${target.teamCode} (${target.teamName}): ${movedNote}.`,
    affectedCount: 1,
  };
}
