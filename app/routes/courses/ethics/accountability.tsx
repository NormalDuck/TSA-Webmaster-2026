import { LessonSection } from "@/components/course";

export default function Accountability() {
  return (
    <>
      <LessonSection title="Who is responsible?">
        <p>
          AI cannot be fined, apologize, or make things right. Responsibility belongs to people and
          organizations, but it can be hard to tell which ones, because many are involved.
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Developers</strong> choose the training data, test the model, and set its
            safeguards.
          </li>
          <li>
            <strong>Organizations</strong> decide where to use AI and how closely to supervise it.
          </li>
          <li>
            <strong>Users</strong> decide what to ask for and what to do with the answer.
          </li>
          <li>
            <strong>Governments</strong> set the rules and decide how they are enforced.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Two cases">
        <p>
          <strong>Air Canada:</strong> a chatbot gave a customer wrong information about bereavement
          fares. The airline argued that the chatbot was responsible for its own actions. In 2024, a
          Canadian tribunal disagreed and ordered the airline to pay, because it is responsible for
          everything on its website.
        </p>
        <p>
          <strong>Mata v. Avianca:</strong> in 2023, lawyers in New York submitted a legal document
          with court cases that ChatGPT had made up. The judge fined them and their firm $5,000.
          Using the tool was not the problem. Failing to check it was.
        </p>
      </LessonSection>

      <LessonSection title="The black box problem">
        <p>
          Even experts cannot always explain why a large model gave a certain answer. That is a
          serious issue when AI affects someone's job, loan, or medical care, because the person
          deserves a reason and a way to appeal.
        </p>
      </LessonSection>

      <LessonSection title="What accountability looks like">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>People are told when AI is used in a decision about them.</li>
          <li>A qualified person reviews important decisions and has the power to change them.</li>
          <li>Records are kept so mistakes can be investigated.</li>
          <li>There is a clear way to report a problem and get it corrected.</li>
        </ul>
        <p>For your own work, the rule is simple: if you submit it, you are responsible for it.</p>
      </LessonSection>
    </>
  );
}
