import { type ComponentType, type ReactNode, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getCourse, type CourseSlug } from "@/lib/courses";
import { cn } from "@/lib/utils";
import { useCourseCompletion } from "~/store/couse-completion";
import confetti from "canvas-confetti";

interface CourseLessonProps {
  courseItems: Array<{ lesson: string; title: string; complete: boolean }>;
  current: string;
  onSelect: (lesson: string) => void;
}

export function CourseLesson({ courseItems, current, onSelect }: CourseLessonProps) {
  return (
    <nav
      aria-label="Lessons"
      className="fixed inset-x-0 bottom-0 mx-auto flex justify-center items-center gap-2 border rounded-full border-white/10 w-max h-10 p-5 my-5 z-30 bg-background/80 backdrop-blur-xs"
    >
      {courseItems.map(({ lesson, title, complete }) => (
        <Tooltip key={lesson}>
          <TooltipTrigger
            aria-label={`${title}${complete ? " (completed)" : ""}`}
            aria-current={current === lesson ? "step" : undefined}
            onClick={() => onSelect(lesson)}
            className={cn(
              "rounded-full duration-300 size-5 hover:size-7 border cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring",
              complete ? "bg-white" : "bg-gray-500",
              current === lesson && "ring-2 ring-primary",
            )}
          />
          <TooltipContent>{title}</TooltipContent>
        </Tooltip>
      ))}
    </nav>
  );
}

interface CoursePageProps {
  slug: CourseSlug;
  /** Lesson components, keyed by the lesson ids in lib/courses.ts. Unwritten lessons are left out. */
  lessons: Partial<Record<string, ComponentType>>;
}

export function CoursePage({ slug, lessons }: CoursePageProps) {
  const [urlSearchParams, setUrlSearchParams] = useSearchParams();
  const completed = useCourseCompletion((state) => state[slug]);
  const markLessonDone = useCourseCompletion((state) => state.markLessonDone);
  const visitLesson = useCourseCompletion((state) => state.visitLesson);

  const course = getCourse(slug);
  const requested = course.lessons.findIndex(({ id }) => id === urlSearchParams.get("lesson"));
  const index = Math.max(requested, 0);
  const lesson = course.lessons[index];
  const next = course.lessons[index + 1];
  const Content = lessons[lesson.id];

  useEffect(() => visitLesson(slug, lesson.id), [visitLesson, slug, lesson.id]);

  const selectLesson = (id: string) => {
    setUrlSearchParams((prev) => {
      const updated = new URLSearchParams(prev);
      updated.set("lesson", id);
      return updated;
    });
  };

  return (
    <>
      <main className="mx-auto max-w-3xl px-5 pt-10 pb-28 flex flex-col gap-6 items-center">
        <p className="text-muted-foreground">
          {course.title} &middot; Lesson {index + 1} of {course.lessons.length}
        </p>
        <h1 className="tracking-tighter font-bold text-5xl">{lesson.title}</h1>
        {Content && <Content />}
        {next ? (
          <Button
            className="self-center"
            onClick={() => {
              markLessonDone(slug, lesson.id);
              selectLesson(next.id);
            }}
          >
            Complete
          </Button>
        ) : (
          <Link
            to="/courses"
            className={cn(buttonVariants(), "self-center")}
            onClick={() => {
              void confetti();
              markLessonDone(slug, lesson.id);
            }}
          >
            Return to courses
          </Link>
        )}
      </main>
      <CourseLesson
        courseItems={course.lessons.map(({ id, title }) => ({
          lesson: id,
          title,
          complete: Boolean(completed[id]),
        }))}
        current={lesson.id}
        onSelect={selectLesson}
      />
    </>
  );
}

export function LessonSection({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="flex flex-col gap-2 text-gray-300 text-lg animate-in fade-in duration-700">
      <h2 className="text-2xl font-bold tracking-tight text-foreground">{title}</h2>
      {children}
    </section>
  );
}
