import { LessonSection } from "@/components/course";

export default function WhenNotToUse() {
  return (
    <>
      <LessonSection title="Sometimes the best tool is not AI">
        <p>
          Knowing when to skip AI is part of using it well. Before you open a chatbot, consider what
          could go wrong and what you might lose by using it.
        </p>
      </LessonSection>

      <LessonSection title="Avoid it when">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>It is an emergency.</strong> Call 911 or your local emergency number.
          </li>
          <li>
            <strong>A mistake could seriously hurt someone.</strong> Ask a doctor, lawyer, or other
            professional about medicine, legal trouble, or safety.
          </li>
          <li>
            <strong>The information is private.</strong> Do not paste in secrets, whether they are
            yours or someone else's.
          </li>
          <li>
            <strong>It is against the rules.</strong> This includes tests and assignments where AI
            is not allowed.
          </li>
          <li>
            <strong>The practice is the point.</strong> If you are meant to be learning the skill,
            do the hard part yourself.
          </li>
          <li>
            <strong>It should come from you.</strong> An apology, a personal essay, or a message to
            a grieving friend means more in your own words.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Use something simpler">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>A calculator is better for exact arithmetic.</li>
          <li>An official website is better for deadlines, rules, and schedules.</li>
          <li>A search engine is better when you want to find a specific page.</li>
          <li>
            A teacher, librarian, or friend can understand your situation and follow up later.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Four questions to ask">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Am I allowed to use AI here?</li>
          <li>Can I tell whether the answer is right?</li>
          <li>What happens if it is wrong?</li>
          <li>Will I lose something important by not doing this myself?</li>
        </ul>
        <p>If you cannot check the answer and being wrong would matter, do not depend on AI.</p>
      </LessonSection>
    </>
  );
}
