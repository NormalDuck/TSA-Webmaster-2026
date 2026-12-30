import { LessonSection } from "@/components/course";

export default function ToolCalling() {
  return (
    <>
      <LessonSection title="Models can only write">
        <p>
          On its own, a language model just produces text. It cannot check the weather or send an
          email. <strong>Tool calling</strong> closes that gap: the model writes a structured
          request, and a separate program carries it out.
        </p>
      </LessonSection>

      <LessonSection title="Step by step">
        <p>Suppose you ask, "Do I need an umbrella in Seattle today?"</p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            The app tells the model which tools exist, including one named <code>get_weather</code>{" "}
            that needs a city.
          </li>
          <li>The model decides that the tool would help and writes a request for it.</li>
          <li>The app checks the request and runs the actual weather lookup.</li>
          <li>The result goes back into the model's context.</li>
          <li>The model uses it to answer: "Yes, rain is expected this afternoon."</li>
        </ul>
        <p>The request might look like this:</p>
        <pre className="whitespace-pre-wrap rounded-lg border border-white/10 bg-white/5 p-4 text-sm">
          <code>{`{
  "tool": "get_weather",
  "input": { "city": "Seattle" }
}`}</code>
        </pre>
      </LessonSection>

      <LessonSection title="The app stays in control">
        <p>
          The model asks, but the app acts. That makes the app the right place for safety checks: it
          can refuse a request, limit what a tool can reach, or ask you to approve it first.
        </p>
      </LessonSection>

      <LessonSection title="What makes a good tool">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>A clear name and a description of when to use it</li>
          <li>Specific inputs, such as a date in a fixed format</li>
          <li>Helpful error messages, so the model can correct itself</li>
          <li>
            Only the access it needs. A tool that reads a calendar should not be able to delete it.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="What can go wrong">
        <p>
          The model may choose the wrong tool, fill in a wrong value, or misread the result. Tools
          that only read information are lower risk. Tools that send, spend, or delete deserve a
          confirmation step.
        </p>
      </LessonSection>
    </>
  );
}
