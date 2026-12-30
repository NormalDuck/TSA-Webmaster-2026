import { LessonSection } from "@/components/course";

export default function Overreliance() {
  return (
    <>
      <LessonSection title="When help becomes a crutch">
        <p>
          Over-reliance means accepting AI output without judging it, or using AI so often that you
          stop building the skill yourself. It is related to <strong>automation bias</strong>, our
          tendency to trust a computer's suggestion even when there are signs it is wrong.
        </p>
      </LessonSection>

      <LessonSection title="What research suggests">
        <p>
          In a study of nearly a thousand high school math students in Turkey, those who practiced
          with a standard chatbot solved more practice problems. When the chatbot was taken away for
          the exam, they scored 17% lower than students who never had it. A version designed to give
          hints instead of answers largely avoided that drop.
        </p>
        <p>
          This is one study, but the lesson is useful: finishing the work and learning from it are
          not the same thing.
        </p>
      </LessonSection>

      <LessonSection title="Keep your brain in the loop">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Try first.</strong> Spend a few minutes on the problem before you ask.
          </li>
          <li>
            <strong>Ask for hints.</strong> For example: "Do not give me the answer. Ask me one
            question that helps me find my mistake."
          </li>
          <li>
            <strong>Explain it back.</strong> Close the chat and describe the idea in your own
            words.
          </li>
          <li>
            <strong>Disagree.</strong> Look for something in the answer that is weak, missing, or
            wrong.
          </li>
          <li>
            <strong>Practice without it.</strong> Do some work unaided so you know what you can
            really do.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Feelings and friendships">
        <p>
          Chatbots are often designed to be agreeable, so they may tell you what you want to hear.
          They can be useful for organizing your thoughts, but they do not know you or care about
          you as a person does. For serious problems, talk to a friend, family member, counselor, or
          doctor. In the US, you can call or text 988 at any time in a crisis.
        </p>
      </LessonSection>
    </>
  );
}
