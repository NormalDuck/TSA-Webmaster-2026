import { COURSES, type CourseSlug } from "@/lib/courses";

export type ProgressData = Record<CourseSlug, Record<string, boolean>> & {
  lastLesson: { course: CourseSlug; lesson: string } | null;
};

export const LESSON_XP = 20;

const LESSONS = COURSES.flatMap(({ slug, lessons }) => lessons.map(({ id }) => ({ slug, id })));

/** `share` is the fraction of all lessons a level takes, so levels adjust as lessons are added. */
export const LEVELS = [
  { title: "Beachcomber", share: 0 },
  { title: "Wader", share: 0.15 },
  { title: "Swimmer", share: 0.4 },
  { title: "Surfer", share: 0.65 },
  { title: "Wave Master", share: 1 },
].map(({ title, share }) => ({ title, from: Math.round(LESSONS.length * share) * LESSON_XP }));

function countDone(state: ProgressData, course?: CourseSlug) {
  const lessons = LESSONS.filter(({ slug }) => !course || slug === course);
  return { done: lessons.filter(({ slug, id }) => state[slug][id]).length, total: lessons.length };
}

/** Percentage of lessons completed, from 0 to 100, in one course or in all of them. */
export function getPercent(state: ProgressData, course?: CourseSlug) {
  const { done, total } = countDone(state, course);
  return Math.round((done / total) * 100);
}

export function getXp(state: ProgressData) {
  return countDone(state).done * LESSON_XP;
}

export function getLevel(xp: number) {
  const index = LEVELS.filter(({ from }) => xp >= from).length - 1;
  const { title, from } = LEVELS[index];
  const next = LEVELS.at(index + 1);
  return {
    number: index + 1,
    title,
    /** XP still needed for the next level, or 0 at the top level. */
    remaining: next ? next.from - xp : 0,
    percent: next ? Math.round(((xp - from) / (next.from - from)) * 100) : 100,
  };
}

export function toDay(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function getBadges(state: ProgressData) {
  return [
    {
      title: "First Splash",
      description: "Finish reading your first lesson",
      earned: LESSONS.some(({ slug, id }) => state[slug][id]),
    },
    ...COURSES.map(({ slug, title }) => ({
      title,
      description: "Finish every lesson in this course",
      earned: getPercent(state, slug) === 100,
    })),
  ];
}
