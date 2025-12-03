export interface AnalysisResult {
  reps: number;
  qualityScore: number;
}

// Deterministic fake analysis to keep flows testable without real CV models
export const analyzeDrillVideo = async (videoUri: string): Promise<AnalysisResult> => {
  const hash = videoUri.split("/").pop()?.length ?? 3;
  const reps = 8 + (hash % 6);
  const qualityScore = 70 + (hash % 25);
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { reps, qualityScore };
};
