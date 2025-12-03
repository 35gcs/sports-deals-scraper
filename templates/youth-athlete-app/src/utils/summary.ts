import { DrillResult, Session, WeeklySummary } from "../types";

export const summarizeWeek = (sessions: Session[]): WeeklySummary => {
  const totalReps = sessions.reduce((sum, session) => sum + session.drillResults.reduce((r, d) => r + d.reps, 0), 0);
  const averageQuality = average(
    sessions.flatMap((session) => session.drillResults.map((drill) => drill.qualityScore))
  );

  return {
    sessions: sessions.length,
    totalReps,
    averageQuality: Number(averageQuality.toFixed(1))
  };
};

const average = (values: number[]): number => {
  if (!values.length) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
};
