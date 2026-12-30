import { LessonSection } from "@/components/course";

export default function Agents() {
  return (
    <>
      <LessonSection title="From answering to doing">
        <p>
          A chatbot replies to your message. An <strong>AI agent</strong> is given a goal and works
          toward it over several steps, using tools such as a web browser, a calendar, or a code
          editor.
        </p>
        <p>
          Ask a chatbot to plan a study schedule, and it writes one. Ask an agent, and it could read
          your calendar, find free time, and add the study sessions.
        </p>
      </LessonSection>

      <LessonSection title="The agent loop">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Look:</strong> read the goal and the current situation.
          </li>
          <li>
            <strong>Decide:</strong> choose the next step.
          </li>
          <li>
            <strong>Act:</strong> use a tool.
          </li>
          <li>
            <strong>Check:</strong> read the result and decide whether the goal is met.
          </li>
        </ul>
        <p>The agent repeats this loop until it finishes, gets stuck, or reaches a limit.</p>
      </LessonSection>

      <LessonSection title="What an agent is made of">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            A <strong>model</strong> that makes the decisions
          </li>
          <li>
            <strong>Instructions</strong> that describe its job and limits
          </li>
          <li>
            <strong>Tools</strong> that let it act
          </li>
          <li>
            <strong>Context or memory</strong> that keeps track of what has happened
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Agent or automation?">
        <p>
          A regular automation follows fixed steps: when a form is submitted, send an email. It is
          cheap and predictable. An agent chooses its own steps, which helps when the path is not
          known in advance but also makes it less predictable. If a simple rule can do the job, use
          the simple rule.
        </p>
      </LessonSection>

      <LessonSection title="Small errors add up">
        <p>
          If each step works 95% of the time, a task with 10 independent steps finishes without an
          error only about 60% of the time. This is why agents need checks along the way, and why a
          person should approve important actions such as sending, buying, or deleting.
        </p>
      </LessonSection>
    </>
  );
}
