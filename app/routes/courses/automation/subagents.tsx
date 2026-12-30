import { LessonSection } from "@/components/course";

export default function Subagents() {
  return (
    <>
      <LessonSection title="What is a subagent?">
        <p>
          A <strong>subagent</strong> is an agent that another agent starts to handle one part of a
          larger job. The main agent gives it a task, the subagent works separately, and then it
          reports back.
        </p>
      </LessonSection>

      <LessonSection title="Why split the work?">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Cleaner context:</strong> a subagent can read 30 pages and return only the key
            points, so the main agent is not buried in details.
          </li>
          <li>
            <strong>Speed:</strong> independent tasks can run at the same time.
          </li>
          <li>
            <strong>Focus:</strong> each one can have its own instructions, tools, and even a
            different model.
          </li>
          <li>
            <strong>Limited access:</strong> a research subagent can be allowed to read files but
            not change them.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="An example">
        <p>
          You are comparing three colleges. The main agent sends one subagent to research each
          school, asking all of them for cost, majors, and application deadlines. It then combines
          the three reports into one table.
        </p>
      </LessonSection>

      <LessonSection title="Give complete instructions">
        <p>
          A subagent usually starts fresh and may not see your earlier conversation. A good
          assignment includes the goal, the necessary background, the limits, and the format of the
          answer.
        </p>
        <p>
          <strong>Weak:</strong> "Look into State University."
        </p>
        <p>
          <strong>Strong:</strong> "Find the current in-state tuition, the application deadline, and
          whether State University offers a nursing major. Use only the official website and include
          a link for each fact."
        </p>
      </LessonSection>

      <LessonSection title="When not to use them">
        <p>
          Subagents use more tokens and can repeat work or disagree with each other. They are a poor
          fit for small tasks, or when each step depends on the one before it. If one agent can do
          the job well, use one.
        </p>
      </LessonSection>
    </>
  );
}
