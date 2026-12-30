import { LessonSection } from "@/components/course";

export default function GoodPractices() {
  return (
    <>
      <LessonSection title="Plan for mistakes">
        <p>
          You cannot guarantee that an AI agent will never be tricked or make an error. You can make
          sure that a mistake stays small and can be undone.
        </p>
      </LessonSection>

      <LessonSection title="Use a sandbox">
        <p>
          A <strong>sandbox</strong> is a separate space where a program can run without reaching
          the rest of your computer. Examples include a virtual machine, a container, or a spare
          account with no personal files. As the Hugging Face case showed, a sandbox can have gaps,
          so limit its internet access and do not make it your only protection.
        </p>
      </LessonSection>

      <LessonSection title="Give the least access possible">
        <p>
          This idea is called the <strong>principle of least privilege</strong>.
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Share one folder, not your whole drive.</li>
          <li>Choose read-only access if the agent does not need to make changes.</li>
          <li>Use a separate test account instead of your main one.</li>
          <li>Remove access when the task is done.</li>
        </ul>
      </LessonSection>

      <LessonSection title="Keep a person in charge">
        <p>
          Require approval before an agent sends a message, spends money, deletes files, installs
          software, or changes a password. Read the request each time. Clicking "Allow" out of habit
          defeats the purpose, and so does a setting that approves everything automatically.
        </p>
      </LessonSection>

      <LessonSection title="Protect secrets and files">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Never paste passwords or API keys into a chat.</li>
          <li>Back up important files somewhere the agent cannot reach.</li>
          <li>Use version control, such as Git, so that you can undo changes to code.</li>
          <li>Set spending limits on paid services.</li>
        </ul>
      </LessonSection>

      <LessonSection title="If something goes wrong">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Stop</strong> the agent and disconnect its access.
          </li>
          <li>
            <strong>Replace</strong> any passwords or keys it could have seen.
          </li>
          <li>
            <strong>Check</strong> the activity log, sent messages, and recent file changes.
          </li>
          <li>
            <strong>Restore</strong> what was lost from a backup.
          </li>
          <li>
            <strong>Report</strong> it to the company, and tell a parent, teacher, or IT staff
            member.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Checklist">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Do I trust where this tool came from?</li>
          <li>What is the worst thing it could do with this access?</li>
          <li>Can I undo it?</li>
          <li>Will I be asked before it does anything important?</li>
        </ul>
        <p>If you do not like one of the answers, reduce the access before you start.</p>
      </LessonSection>
    </>
  );
}
