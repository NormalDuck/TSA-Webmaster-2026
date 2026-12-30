import { LessonSection } from "@/components/course";

export default function Orchestrator() {
  return (
    <>
      <LessonSection title="The project manager">
        <p>
          An <strong>orchestrator</strong> coordinates several agents. It breaks a goal into tasks,
          assigns them, tracks progress, and combines the results. It can be an AI agent, ordinary
          code, or a mix of the two.
        </p>
      </LessonSection>

      <LessonSection title="Common patterns">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Chain:</strong> each step passes its result to the next, such as research, then
            outline, then draft.
          </li>
          <li>
            <strong>Parallel:</strong> several agents work at once and their results are combined.
          </li>
          <li>
            <strong>Router:</strong> a request is sorted and sent to the right specialist.
          </li>
          <li>
            <strong>Reviewer:</strong> one agent creates something, another critiques it, and the
            work is revised.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="An example">
        <p>A student club wants a monthly newsletter.</p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>The orchestrator collects the list of events.</li>
          <li>One agent drafts the event summaries while another writes photo captions.</li>
          <li>A reviewer compares names and dates with the original list.</li>
          <li>The orchestrator puts together the final version.</li>
          <li>A student reads it and presses send.</li>
        </ul>
      </LessonSection>

      <LessonSection title="What a good orchestrator needs">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>A clear definition of when the job is finished</li>
          <li>Limits on time, cost, and number of attempts</li>
          <li>A plan for when an agent fails or gives a poor result</li>
          <li>A log of what each agent did</li>
          <li>Human approval before anything important or permanent</li>
        </ul>
      </LessonSection>

      <LessonSection title="Start small">
        <p>
          More agents mean more cost and more places for a mistake to spread. Begin with one agent.
          Add another only when you can point to a specific problem that it solves, and test each
          part before you connect them.
        </p>
      </LessonSection>
    </>
  );
}
