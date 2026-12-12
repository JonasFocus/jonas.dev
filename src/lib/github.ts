import dynamic from "next/dynamic";

export type Contribution = {
  date: string;
  count: number;
  level: number;
};

export const ActivityCalendar = dynamic(
  () => import("react-activity-calendar").then((mod) => mod.ActivityCalendar),
  { ssr: false },
);

export const filterLastYear = (
  contributions: Contribution[],
): Contribution[] => {
  const today = new Date();
  today.setHours(23, 59, 59, 999);

  const oneYearAgo = new Date(today);
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  oneYearAgo.setHours(0, 0, 0, 0);

  const startDate = [
    oneYearAgo.getFullYear(),
    String(oneYearAgo.getMonth() + 1).padStart(2, "0"),
    String(oneYearAgo.getDate()).padStart(2, "0"),
  ].join("-");

  const endDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return contributions
    .filter(({ date }) => date >= startDate && date <= endDate)
    .sort((a, b) => a.date.localeCompare(b.date));
};

export type GithubStats = {
  longestStreak: number;
  activeDays: number;
  busiestDay: {
    date: string;
    count: number;
  } | null;
  totalContributions: number;
};

export const calculateGithubStats = (
  contributions: Contribution[],
): GithubStats => {
  let longestStreak = 0;
  let currentStreak = 0;
  let activeDays = 0;
  let totalContributions = 0;

  let busiestDay: GithubStats["busiestDay"] = null;

  for (const day of contributions) {
    totalContributions += day.count;

    if (day.count > 0) {
      activeDays++;
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 0;
    }

    if (!busiestDay || day.count > busiestDay.count) {
      busiestDay = {
        date: day.date,
        count: day.count,
      };
    }
  }

  return {
    longestStreak,
    activeDays,
    busiestDay,
    totalContributions,
  };
};
