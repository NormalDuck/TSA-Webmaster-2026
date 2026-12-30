import { LessonSection } from "@/components/course";

export default function ContextManagement() {
  return (
    <>
      <LessonSection title="Give it the right information">
        <p>
          As you learned in the Foundations course, a model works from what is in its context.
          Managing context means giving it what it needs and leaving out what it does not.
        </p>
      </LessonSection>

      <LessonSection title="Working with attachments">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            Attach the actual assignment, rubric, or article instead of describing it from memory.
          </li>
          <li>
            Tell the AI what each file is for: "Use the rubric to review the essay. Do not rewrite
            it."
          </li>
          <li>Point to the relevant part, such as "pages 12 to 15" or "the table in section 3".</li>
          <li>
            Check that the file was read properly. Scans, handwriting, charts, and complex tables
            are often misread.
          </li>
        </ul>
        <p>A quick test is to ask for a detail you already know from the file.</p>
      </LessonSection>

      <LessonSection title="One topic per chat">
        <p>
          If you ask about chemistry, then a birthday gift, then chemistry again, all of it stays in
          the context and can muddy later answers. Start a new chat for each new topic.
        </p>
      </LessonSection>

      <LessonSection title="When a chat gets long">
        <p>
          In a long conversation, early details may be overlooked, shortened, or dropped. Ask for a
          summary of the decisions, facts, and open questions, correct any mistakes in it, and paste
          it into a new chat.
        </p>
      </LessonSection>

      <LessonSection title="Saved instructions">
        <p>
          Many apps let you save preferences, or group chats and files into a project. This helps
          with things you would otherwise repeat, like "I am in 10th grade" or "Use metric units".
          Review saved memories from time to time and delete anything outdated or too personal.
        </p>
      </LessonSection>

      <LessonSection title="Before you upload">
        <p>
          Remove names, contact details, and private information that the task does not need. Only
          upload files you have permission to share.
        </p>
      </LessonSection>
    </>
  );
}
