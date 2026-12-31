import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { COURSES } from "@/lib/courses";
import { getPercent, LESSON_XP, LEVELS } from "@/lib/gamification";
import { cn } from "@/lib/utils";
import { useCourseCompletion } from "~/store/couse-completion";
import type { Route } from "./+types/home";
import { motion } from "framer-motion";
import { ScrollingCarousel } from "@/components/scrolling-carousel";
import { LIPSUM } from "@/lib/lipsum";

// oxlint-disable-next-line no-empty-pattern
export function meta({}: Route.MetaArgs) {
  return [
    { title: "wAIve | Learn AI for free" },
    {
      name: "description",
      content: "Free, high school level lessons on AI concepts, tools, and ethics.",
    },
  ];
}

const STATS = [
  { value: COURSES.length, label: "courses" },
  { value: COURSES.reduce((total, { lessons }) => total + lessons.length, 0), label: "lessons" },
  { value: "$0", label: "for everything" },
  { value: "0", label: "accounts to create" },
];

export default function Home() {
  const progress = useCourseCompletion();
  const { lastLesson } = progress;

  return (
    <main>
      <motion.section className="overflow-hidden">
        <div className="mx-5 flex flex-col items-start gap-6 pt-16 pb-10 md:mx-20 md:pt-24 ">
          <h1 className="max-w-5xl font-heading text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-7xl animate-in blur-in-sm slide-in-from-top-10 duration-700">
            Catch the w<span className="text-chart-2">AI</span>ve. Learn AI for free.
          </h1>
          <p className="max-w-2xl  text-lg text-gray-300 delay-75 md:text-xl">
            High school level lessons on how AI works, how to use it well, and how to use it
            ethically. Start from zero and go at your own pace.
          </p>
          <div className="flex flex-wrap gap-3">
            <StartLink lastLesson={lastLesson} />
            <a
              href="#course-breakdown"
              className={cn(buttonVariants({ variant: "secondary" }), "h-11 px-5 text-base")}
            >
              See the courses
            </a>
          </div>
        </div>

        <div aria-hidden className="relative h-32 md:h-52">
          <Wave className="h-full text-chart-2/25 motion-safe:animate-[wave_26s_linear_infinite]" />
          <Wave className="h-4/5 text-chart-3/40 motion-safe:animate-[wave_18s_linear_infinite_reverse]" />
          <Wave className="h-3/5 text-primary motion-safe:animate-[wave_12s_linear_infinite]" />
        </div>
        <dl className="grid grid-cols-2 gap-x-5 gap-y-6 bg-primary px-5 pt-2 pb-10 text-primary-foreground md:grid-cols-4 md:px-20">
          {STATS.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt>{label}</dt>
              <dd className="font-heading text-4xl font-extrabold">{value}</dd>
            </div>
          ))}
        </dl>
      </motion.section>

      <section id="course-breakdown" className="mx-5 scroll-mt-16 py-20 md:mx-20">
        <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          What you'll learn
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-gray-300">
          New to AI? Take the courses in order. Already know the basics? Jump to any of them.
        </p>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map(({ slug, title, description, lessons }, i) => {
            const percent = getPercent(progress, slug);
            return (
              <motion.li
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: i * 0.05, ease: "circOut" }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                key={slug}
              >
                <Link
                  to={`/courses/${slug}`}
                  className="group flex h-full flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 outline-none hover:border-chart-2/60 hover:bg-white/8 focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
                  <p className="text-gray-300">{description}</p>
                  <p className="mt-auto flex items-center justify-between pt-3 text-chart-2">
                    <span>
                      {lessons.length} lessons
                      {percent > 0 && `, ${percent}% done`}
                    </span>
                    <ArrowRight
                      aria-hidden
                      className="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                    />
                  </p>
                </Link>
              </motion.li>
            );
          })}
        </ol>
      </section>

      <div className="m-8 pb-20 overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ScrollingCarousel className="gap-2" gap={2}>
          <div className="shrink-0 w-100 bg-white/5 rounded border-white/10 border flex justify-center align-middle text-center items-center p-10">
            {LIPSUM}
          </div>
          <div className="shrink-0 w-100 bg-white/5 rounded border-white/10 border flex justify-center align-middle text-center items-center p-10">
            {LIPSUM}
          </div>
          <div className="shrink-0 w-100 bg-white/5 rounded border-white/10 border flex justify-center align-middle text-center items-center p-10">
            {LIPSUM}
          </div>
          <div className="shrink-0 w-100 bg-white/5 rounded border-white/10 border flex justify-center align-middle text-center items-center p-10">
            {LIPSUM}
          </div>
          <div className="shrink-0 w-100 bg-white/5 rounded border-white/10 border flex justify-center align-middle text-center items-center p-10">
            {LIPSUM}
          </div>
          <div className="shrink-0 w-100 bg-white/5 rounded border-white/10 border flex justify-center align-middle text-center items-center p-10">
            {LIPSUM}
          </div>
          <div className="shrink-0 w-100 bg-white/5 rounded border-white/10 border flex justify-center align-middle text-center items-center p-10">
            {LIPSUM}
          </div>
          <div className="shrink-0 w-100 bg-white/5 rounded border-white/10 border flex justify-center align-middle text-center items-center p-10">
            {LIPSUM}
          </div>
        </ScrollingCarousel>
      </div>

      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-5 pt-20 md:mx-20">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Go from Beachcomber to Wave Master
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-gray-300">
            Every lesson you finish earns {LESSON_XP} XP. Your level and badges are saved in your
            browser, so you can pick up where you left off.
          </p>
          <ol className="mt-10 grid gap-2 pb-20 md:grid-cols-5 md:items-end md:pb-0">
            {LEVELS.map(({ title, from }, index) => {
              const targetHeight = index * 50 + 100;
              console.log(`h-[${targetHeight}px]`);
              return (
                <motion.li
                  key={title}
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  style={{ height: `${targetHeight}px` }}
                  className={`flex origin-bottom items-baseline justify-between rounded-lg border-chart-2 bg-primary/40 p-4 md:block md:rounded-b-none md:border-t-4 `}
                >
                  <h3 className="text-lg font-bold text-shrink">{title}</h3>
                  <p className="text-gray-300">{from} XP</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>
    </main>
  );
}

function StartLink({ lastLesson }: { lastLesson: { course: string; lesson: string } | null }) {
  return (
    <Link
      to={
        lastLesson
          ? `/courses/${lastLesson.course}?lesson=${lastLesson.lesson}`
          : `/courses/${COURSES[0].slug}`
      }
      className={cn(buttonVariants(), "h-11 px-5 text-base")}
    >
      {lastLesson ? "Continue learning" : "Start learning"}
      <ArrowRight aria-hidden />
    </Link>
  );
}

function Wave({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 2880 200"
      preserveAspectRatio="none"
      className={cn("absolute bottom-0 left-0 w-[200%] min-w-[1800px] fill-current", className)}
    >
      <path d="M0 100C240 0 480 0 720 100S1200 200 1440 100S1920 0 2160 100S2640 200 2880 100V201H0Z" />
    </svg>
  );
}
