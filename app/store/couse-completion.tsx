import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import type { CourseSlug } from "@/lib/courses";
import { getPercent, type ProgressData } from "@/lib/gamification";

type CourseCompletion = ProgressData & {
  markLessonDone: (course: CourseSlug, lesson: string) => void;
  visitLesson: (course: CourseSlug, lesson: string) => void;
  resetProgress: () => void;
};

const emptyProgress = (): ProgressData => ({
  foundation: {},
  ethics: {},
  tools: {},
  "local-ai": {},
  automation: {},
  warnings: {},
  lastLesson: null,
});

export const useCourseCompletion = create<CourseCompletion>()(
  persist(
    immer((set) => ({
      ...emptyProgress(),
      markLessonDone: (course, lesson) =>
        set((state) => {
          state[course][lesson] = true;
        }),
      visitLesson: (course, lesson) =>
        set((state) => {
          state.lastLesson = { course, lesson };
        }),
      resetProgress: () => set(emptyProgress()),
    })),
    {
      name: "course-completion",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export function selectProgress(state: ProgressData) {
  return getPercent(state);
}
