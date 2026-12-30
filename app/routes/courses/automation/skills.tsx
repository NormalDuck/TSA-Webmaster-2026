import { LessonSection } from "@/components/course";

export default function Skills() {
  return (
    <>
      <LessonSection title="What is a skill?">
        <p>
          A <strong>skill</strong> is a set of saved instructions that teaches an agent how to do a
          particular task. Instead of explaining your lab report format in every chat, you write it
          down once and the agent uses it when needed.
        </p>
      </LessonSection>

      <LessonSection title="What is inside">
        <p>
          In the open Agent Skills format, a skill is a folder with a file called{" "}
          <code>SKILL.md</code>. The folder can also hold scripts, templates, and reference
          documents. A simple one looks like this:
        </p>
        <pre className="whitespace-pre-wrap rounded-lg border border-white/10 bg-white/5 p-4 text-sm">
          <code>{`---
name: lab-report
description: Formats a science lab report. Use when
  the user asks for help organizing a lab report.
---

1. Ask for the student's own data and notes.
2. Use these sections: Question, Hypothesis,
   Materials, Procedure, Results, Conclusion.
3. Point out missing units or labels.
4. Do not invent data or write the conclusion.`}</code>
        </pre>
      </LessonSection>

      <LessonSection title="Loaded only when needed">
        <p>
          At first, the agent sees only each skill's name and description. When your request
          matches, it reads the full instructions, and it opens the extra files only if the task
          calls for them. This keeps the context from filling up with instructions it is not using.
        </p>
        <p>
          That makes the description important. It should say what the skill does and when to use
          it.
        </p>
      </LessonSection>

      <LessonSection title="Skills and tools">
        <p>
          A tool gives an agent an ability, like opening a spreadsheet. A skill gives it know-how,
          like the way your club prepares its budget. They work well together.
        </p>
      </LessonSection>

      <LessonSection title="Tips">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Create a skill after you notice yourself repeating the same instructions.</li>
          <li>Keep it focused on one job.</li>
          <li>Test it with several real requests and improve it.</li>
          <li>
            Read any skill you download before using it, because it can contain harmful instructions
            or code.
          </li>
        </ul>
      </LessonSection>
    </>
  );
}
