import { buttonVariants } from "@/components/ui/button";
import { COURSES } from "@/lib/courses";
import { useState } from "react";
import { Link } from "react-router";
import { useCourseCompletion } from "~/store/couse-completion";

export function meta() {
  return [{ title: "Courses | wAIve" }];
}

interface CourseCardProps {
  title: string;
  status: "Start" | "Review";
  to: string;
}

export function CourseCard({ status, title, to }: CourseCardProps) {
  return (
    <div className="flex w-full rounded border border-white/10 p-5 flex-row items-center gap-2">
      <div>{title}</div>
      <Link
        to={to}
        aria-label={`${status} ${title}`}
        className={buttonVariants({ className: "ml-auto" })}
      >
        {status}
      </Link>
    </div>
  );
}

interface CourseSectionProps {
  courses: Array<CourseCardProps>;
  courseTitle: string;
  description: string;
  defaultExpanded?: boolean;
}

export function CourseSection({
  courseTitle,
  description,
  courses,
  defaultExpanded = true,
}: CourseSectionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const completed = courses.filter(({ status }) => status === "Review").length;

  return (
    <section>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-5 rounded border border-white/10 bg-white/5 p-5 text-left cursor-pointer"
      >
        <span className="flex flex-col gap-2">
          <span className="text-xl font-bold">{courseTitle}</span>
          <span className="text-white/50">{description}</span>
        </span>
        <span className="ml-auto shrink-0 text-white/50">
          {completed} / {courses.length}
        </span>
      </button>
      {expanded && courses.map((course) => <CourseCard key={course.to} {...course} />)}
    </section>
  );
}

export default function Courses() {
  const completion = useCourseCompletion();

  return (
    <main className="mx-5 md:mx-30 my-10 flex flex-col gap-5">
      <h1 className="text-5xl font-bold tracking-tight">Courses</h1>
      {COURSES.map(({ slug, title, description, lessons }) => (
        <CourseSection
          defaultExpanded={
            !lessons.find((lesson) => {
              console.log(completion[slug][lesson.id]);
              return completion[slug][lesson.id];
            })
          }
          key={slug}
          courseTitle={title}
          description={description}
          courses={lessons.map((lesson) => ({
            title: lesson.title,
            status: completion[slug][lesson.id] ? "Review" : "Start",
            to: `/courses/${slug}?lesson=${lesson.id}`,
          }))}
        />
      ))}
    </main>
  );
}
