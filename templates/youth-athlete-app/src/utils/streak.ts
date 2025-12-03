import { Session } from "../types";

export const calculateStreak = (sessions: Session[], today: Date = new Date()): number => {
  const sorted = sessions
    .map((s) => s.date)
    .sort((a, b) => (a < b ? 1 : -1));

  let streak = 0;
  let cursor = new Date(today);

  for (const date of sorted) {
    const dateObj = new Date(date);
    if (isSameDay(dateObj, cursor)) {
      streak += 1;
      cursor = addDays(cursor, -1);
    } else if (dateObj < cursor) {
      break;
    }
  }

  return streak;
};

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

const addDays = (date: Date, days: number) => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};
