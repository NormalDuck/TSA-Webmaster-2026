import { LessonSection } from "@/components/course";

export default function Plugins() {
  return (
    <>
      <LessonSection title="What is a plugin?">
        <p>
          A <strong>plugin</strong> is a package that adds new abilities to an AI app. Instead of
          setting up several pieces yourself, you install them together. It is similar to adding an
          extension to your web browser.
        </p>
      </LessonSection>

      <LessonSection title="What can be inside?">
        <p>The details depend on the app, but a plugin might combine:</p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Skills</strong> that explain how to do certain tasks
          </li>
          <li>
            <strong>MCP servers</strong> that connect to outside services
          </li>
          <li>
            <strong>Commands</strong> that act as shortcuts for common requests
          </li>
          <li>
            <strong>Specialized agents</strong> for particular jobs
          </li>
        </ul>
        <p>
          For example, a school newspaper plugin could include a style guide skill, a connection to
          the shared drive, and a command that checks an article before it is published.
        </p>
      </LessonSection>

      <LessonSection title="How the pieces compare">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            A <strong>tool</strong> is a single action.
          </li>
          <li>
            <strong>MCP</strong> is a standard way to connect tools and data.
          </li>
          <li>
            A <strong>skill</strong> is a set of instructions.
          </li>
          <li>
            A <strong>plugin</strong> is a bundle that can hold all of these.
          </li>
        </ul>
        <p>
          Companies do not all use these words the same way. Some call their add-ons apps,
          extensions, or connectors.
        </p>
      </LessonSection>

      <LessonSection title="Before you install one">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Who made it?</strong> Look for a known developer and recent updates.
          </li>
          <li>
            <strong>What can it access?</strong> A grammar checker should not need your email.
          </li>
          <li>
            <strong>Where does your data go?</strong> A plugin may send it to another company with
            its own privacy policy.
          </li>
          <li>
            <strong>Do you need it?</strong> Every extra plugin adds risk and can use up context.
          </li>
        </ul>
        <p>
          Remove the plugins you have stopped using. Uninstalling may not cancel the access you
          granted, so check your connected accounts as well.
        </p>
      </LessonSection>
    </>
  );
}
