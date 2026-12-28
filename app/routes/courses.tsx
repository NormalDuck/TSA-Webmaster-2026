import { Button } from "@/components/ui/button";
import { LIPSUM } from "@/lib/lipsum";
import { useState } from "react";
import { Link } from "react-router";

interface CourseCardProps {
  title: string;
  description: string;
  status: "continue" | "start";
  course: string;
}
export function CourseCard({ description, status, title, course }: CourseCardProps) {
  alert(course);
  return (
    <div className="flex w-full rounded border border-white/10 p-5 flex-row gap-2">
      <div className="flex flex-col gap-2">
        <div>{title}</div>
        <div className="text-white/50">{description}</div>
      </div>
      <Link to="/course-content" className="grid place-content-center">
        <Button className="ml-auto">{status}</Button>
      </Link>
    </div>
  );
}

interface CourseSectionProps {
  courses: Array<CourseCardProps>;
  courseTitle: string;
  defaultExpanded?: boolean;
}

export function CourseSection({
  courseTitle,
  courses,
  defaultExpanded = true,
}: CourseSectionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  console.log(courses);

  return (
    <>
      <div
        onClick={() => {
          setExpanded(!expanded);
        }}
        className="w-full rounded border border-white/10 p-5"
      >
        {courseTitle}
      </div>
      {expanded && (
        <div className="">
          {courses.map(({ description, status, title }) => {
            return <CourseCard course="" description={description} status={status} title={title} />;
          })}
        </div>
      )}
    </>
  );
}

export default function Courses() {
  return (
    <div className="mx-30 my-10">
      <CourseSection
        courseTitle="AI Foundations"
        courses={[{ description: LIPSUM, status: "continue", title: "What is AI?", course: "" }]}
      ></CourseSection>
    </div>
  );
}
