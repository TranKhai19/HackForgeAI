export type UserRole = "btc" | "judge" | "participant";

export type SkillRole = "Backend" | "Frontend/AI" | "UI/UX" | "Business/Pitching";

export type ExperienceLevel = "Cơ bản" | "Khá" | "Vững";

export interface SkillVector {
  backend: number;
  frontendAi: number;
  uiUx: number;
  business: number;
}

export interface Participant {
  id: string;
  name: string;
  studentId: string;
  major: string;
  primaryRole: SkillRole;
  level: ExperienceLevel;
  skills: string[];
  vector: SkillVector;
  isSolo: boolean;
  teamId?: string;
}

export interface MatchedTeam {
  id: string;
  code: string;
  name: string;
  members: Participant[];
  balanceScore: number;
  avgVector: SkillVector;
  coverageNote: string;
  source: "preformed" | "ai-matched";
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  organization: string;
  specialties: string[];
  availableSlots: string[];
  blockedSlot?: string;
}

export interface ScheduleSlot {
  id: string;
  type: "mentor" | "pitching";
  timeRange: string;
  room: string;
  mentorId?: string;
  mentorName?: string;
  mentorSpecialty?: string;
  teamCode: string;
  teamName: string;
  topic: string;
  status: "scheduled" | "conflict" | "rescheduled" | "completed";
  rescheduleNote?: string;
}

export interface CrossCheckItem {
  id: string;
  slideRef: string;
  deckClaim: string;
  githubEvidence: string;
  filePath: string;
  verdict: "verified" | "partial" | "mismatch";
  explanation: string;
}

export interface JudgeQuestion {
  id: string;
  category: "Kỹ thuật & Mã nguồn" | "Kiến trúc AI" | "Mô hình & Tính thực thi";
  severity: "Trọng tâm" | "Chuyên sâu";
  question: string;
  evidenceAnchor: string;
  expectedSignal: string;
}

export interface SubmissionDossier {
  id: string;
  teamCode: string;
  teamName: string;
  projectName: string;
  track: string;
  githubUrl: string;
  pitchDeckName: string;
  submittedAt: string;
  status: "Đã phân tích" | "Đang chấm" | "Chờ nộp";
  commitCount: number;
  contributors: number;
  primaryStack: string[];
  repoTreeSummary: string[];
  executiveSummary: string;
  architectureNotes: string;
  riskFlags: string[];
  crossChecks: CrossCheckItem[];
  questions: JudgeQuestion[];
  analysisDurationSec: number;
  defaultScores: {
    technical: number;
    aiDepth: number;
    uxProduct: number;
    feasibility: number;
  };
}
