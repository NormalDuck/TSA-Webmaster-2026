import { LessonSection } from "@/components/course";

export default function Prompting() {
  return (
    <>
      <LessonSection title="Say what you actually want">
        <p>
          A prompt is the message you give an AI. The model cannot read your mind, so whatever you
          leave out, it will guess. Imagine giving instructions to a capable new classmate who knows
          nothing about your assignment.
        </p>
      </LessonSection>

      <LessonSection title="The parts of a good prompt">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Task:</strong> what should it do? Use a clear verb such as explain, compare, or
            summarize.
          </li>
          <li>
            <strong>Context:</strong> who is it for, and what does the AI need to know?
          </li>
          <li>
            <strong>Format:</strong> should it be a list, a table, or two paragraphs?
          </li>
          <li>
            <strong>Limits:</strong> what should it avoid, and how long should it be?
          </li>
        </ul>
        <p>You do not need all four every time. A simple question can stay simple.</p>
      </LessonSection>

      <LessonSection title="Before and after">
        <p>
          <strong>Vague:</strong> "Tell me about photosynthesis."
        </p>
        <p>
          <strong>Better:</strong> "Explain photosynthesis to a 9th grader studying for a biology
          quiz. Use one everyday analogy, keep it under 200 words, and end with three practice
          questions without the answers."
        </p>
        <p>
          The second prompt sets the audience, purpose, length, and format, so there is much less to
          guess.
        </p>
      </LessonSection>

      <LessonSection title="Useful techniques">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Show an example.</strong> One sample of the style you want is often clearer than
            a long description.
          </li>
          <li>
            <strong>Split up big tasks.</strong> Ask for an outline first, then work on one section
            at a time.
          </li>
          <li>
            <strong>Separate your material.</strong> Put pasted text under a label such as
            "Article:" so it is not confused with your instructions.
          </li>
          <li>
            <strong>Invite questions.</strong> Add "Ask me anything you need to know before you
            start."
          </li>
          <li>
            <strong>Allow uncertainty.</strong> Add "If you are not sure, say so."
          </li>
        </ul>
        <p>There are no magic words. Clear writing is what makes a prompt work.</p>
      </LessonSection>
    </>
  );
}
