import { LessonSection } from "@/components/course";

export default function Verifying() {
  return (
    <>
      <LessonSection title="Why you need to check">
        <p>
          AI can invent facts, quotes, and sources, and it uses the same confident tone whether it
          is right or wrong. Asking "Are you sure?" is not enough, because the same model that made
          the mistake is grading itself.
        </p>
      </LessonSection>

      <LessonSection title="Match the effort to the risk">
        <p>
          A list of team name ideas needs little checking. A statistic in a report needs a source.
          Anything about health, law, money, or safety needs a reliable source or a qualified
          person.
        </p>
      </LessonSection>

      <LessonSection title="How to check a claim">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Pick out the claims.</strong> Look for names, dates, numbers, quotes, and
            cause-and-effect statements.
          </li>
          <li>
            <strong>Leave the chat.</strong> Search for the claim yourself. This is called lateral
            reading.
          </li>
          <li>
            <strong>Open the source.</strong> Make sure that it exists and that it says what the AI
            claims.
          </li>
          <li>
            <strong>Compare.</strong> Look for a second source that did not simply copy the first.
          </li>
          <li>
            <strong>Check the date.</strong> A correct answer from two years ago may be wrong today.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Watch for these signs">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>A citation with no working link, or one you cannot find anywhere else.</li>
          <li>Very exact numbers without a source.</li>
          <li>Different answers when you ask the same question in a new chat.</li>
          <li>Phrases like "studies show" that never name a study.</li>
        </ul>
      </LessonSection>

      <LessonSection title="Checking math and code">
        <p>
          Work through the math by hand, use a calculator, or test the answer in the original
          equation. Run code with normal inputs and unusual ones, and do not use code you cannot
          explain.
        </p>
        <p>
          A linked source is a good start, but it is not proof. AI can cite a real page and still
          misstate what it says.
        </p>
      </LessonSection>
    </>
  );
}
