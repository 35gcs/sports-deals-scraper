import { SessionTemplate, User } from "../types";

export const getTodaySessionTemplateForAthlete = (
  athlete: User,
  templates: SessionTemplate[]
): SessionTemplate | null => {
  const matches = templates.filter(
    (template) => template.sport === athlete.sport || template.sport === "multi"
  );
  if (!matches.length) return null;
  const index = Math.abs(hashDate(new Date())) % matches.length;
  return matches[index];
};

const hashDate = (date: Date) => {
  return Number(date.toISOString().split("T")[0].replace(/-/g, ""));
};
