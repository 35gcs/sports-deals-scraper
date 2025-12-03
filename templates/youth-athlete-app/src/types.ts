export type UserRole = "athlete" | "parent";

export interface User {
  id: string;
  role: UserRole;
  email: string;
  name: string;
  createdAt: number;
  isAthlete?: boolean;
  age?: number;
  sport?: "basketball" | "soccer" | "baseball" | "football" | "multi";
  level?: "rec" | "club" | "travel" | "elite";
  goals?: string[];
  parentIds?: string[];
  athleteIds?: string[];
}

export interface Drill {
  id: string;
  name: string;
  category: "plyometric" | "stability" | "sport";
  description: string;
  difficulty: 1 | 2 | 3;
  videoUrl: string;
  targetReps: number;
  durationSeconds?: number;
}

export interface SessionTemplate {
  id: string;
  sport: string;
  level: "rec" | "club" | "travel" | "elite";
  drillIds: string[];
}

export interface DrillResult {
  drillId: string;
  reps: number;
  qualityScore: number;
}

export interface Session {
  id: string;
  athleteId: string;
  sessionTemplateId: string;
  date: string;
  completedAt: number;
  drillResults: DrillResult[];
}

export interface WeeklySummary {
  sessions: number;
  totalReps: number;
  averageQuality: number;
}
