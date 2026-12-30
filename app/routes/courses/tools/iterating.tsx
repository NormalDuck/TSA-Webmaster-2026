import { LessonSection } from "@/components/course";

export default function Iterating() {
  return (
    <>
      <LessonSection title="The first answer is a draft">
        <p>
          Good results usually come from a conversation, not one perfect prompt. Read the first
          response, decide what is wrong with it, and ask for a specific change.
        </p>
      </LessonSection>

      <LessonSection title="Give useful feedback">
        <p>"Make it better" leaves the AI guessing. Name the problem and the fix.</p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>"The second paragraph is too technical. Rewrite it without jargon."</li>
          <li>"Keep the first two ideas, replace the third, and explain your choice."</li>
          <li>"This is too long. Cut it in half but keep the example."</li>
        </ul>
      </LessonSection>

      <LessonSection title="Push back">
        <p>
          If something looks wrong, say so and ask for the reasoning. Be careful, though: chatbots
          can be <strong>sycophantic</strong>, meaning they agree with you to please you. A model
          may drop a correct answer just because you objected.
        </p>
        <p>
          Neutral questions work better. Instead of "That is wrong, right?", try "Check this step
          again and show your work" or "What is the strongest argument against this answer?" Then
          confirm the result with a source outside the chat.
        </p>
      </LessonSection>

      <LessonSection title="Know when to start over">
        <p>
          If the AI keeps repeating a mistake, the earlier attempts in the chat may be steering it.
          Open a new chat and write one improved prompt that includes what you learned. You can also
          edit your earlier message, if the app allows it, instead of adding another correction.
        </p>
      </LessonSection>

      <LessonSection title="Example">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>You:</strong> "Give me a thesis about social media and teenagers."
          </li>
          <li>
            <strong>AI:</strong> "Social media has both positive and negative effects on teenagers."
          </li>
          <li>
            <strong>You:</strong> "That is too general. Focus on sleep, take a clear position, and
            give me three options."
          </li>
        </ul>
        <p>
          The second request works because it says what was wrong and what to do instead. The final
          choice, and the essay, are still yours.
        </p>
      </LessonSection>
    </>
  );
}
