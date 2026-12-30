import { Link } from "react-router";
import { Award, Lock } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { COURSES } from "@/lib/courses";
import { getBadges, getLevel, getPercent, getXp } from "@/lib/gamification";
import { cn } from "@/lib/utils";
import { useCourseCompletion } from "~/store/couse-completion";

export function meta() {
  return [{ title: "My progress | wAIve" }];
}

export default function MyProgress() {
  const state = useCourseCompletion();
  const xp = getXp(state);
  const level = getLevel(xp);
  const badges = getBadges(state);
  const { lastLesson } = state;

  const stats = [
    { label: "Total XP", value: xp },
    { label: "Badges", value: `${badges.filter(({ earned }) => earned).length}/${badges.length}` },
    { label: "Complete", value: `${getPercent(state)}%` },
  ];

  return (
    <main className="mx-5 md:mx-30 my-10 flex flex-col gap-8">
      <h1 className="text-5xl font-bold tracking-tight">My progress</h1>

      <section className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
        <Progress value={level.percent}>
          <ProgressLabel className="text-xl font-bold">
            Level {level.number}: {level.title}
          </ProgressLabel>
          <ProgressValue>
            {() => (level.remaining ? `${level.remaining} XP to next level` : "Top level reached")}
          </ProgressValue>
        </Progress>
        <Link
          to={lastLesson ? `/courses/${lastLesson.course}?lesson=${lastLesson.lesson}` : "/courses"}
          className={cn(buttonVariants(), "self-start")}
        >
          {lastLesson ? "Continue where you left off" : "Start learning"}
        </Link>
      </section>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col-reverse rounded-xl border border-white/10 bg-white/5 p-5"
          >
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-3xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="flex flex-col gap-4">
        <h2 className="text-3xl font-bold tracking-tight">Courses</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {COURSES.map(({ slug, title, lessons }) => (
            <div
              key={slug}
              className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-5"
            >
              <Progress value={getPercent(state, slug)}>
                <ProgressLabel className="text-base">{title}</ProgressLabel>
                <ProgressValue />
              </Progress>
              <ul className="text-sm text-muted-foreground">
                {lessons.map(({ id, title: lesson }) => (
                  <li key={id} className="flex justify-between gap-2">
                    <span>{lesson}</span>
                    <span>{state[slug][id] ? "Done" : "Not started"}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-3xl font-bold tracking-tight">Badges</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map(({ title, description, earned }) => (
            <li
              key={title}
              className={cn(
                "flex flex-col gap-1 rounded-xl border p-5",
                earned ? "border-chart-2 bg-chart-2/10" : "border-white/10 border-dashed",
              )}
            >
              {earned ? (
                <Award className="text-chart-2" aria-hidden />
              ) : (
                <Lock className="text-muted-foreground" aria-hidden />
              )}
              <h3 className="font-bold">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
              <p className="text-sm">{earned ? "Earned" : "Locked"}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <p>Your progress is saved in this browser only.</p>
        <Button
          variant="destructive"
          onClick={() => {
            if (window.confirm("Erase all of your progress? This cannot be undone.")) {
              state.resetProgress();
            }
          }}
        >
          Reset progress
        </Button>
      </section>
    </main>
  );
}
