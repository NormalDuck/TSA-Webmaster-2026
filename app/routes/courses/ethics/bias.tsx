import { LessonSection } from "@/components/course";
import { Link } from "react-router";

export default function Bias() {
  return (
    <>
      <LessonSection title="What is AI bias?">
        <p>
          AI bias is when a system produces results that are systematically unfair to certain
          people. It usually does not come from someone writing an unfair rule. It comes from the
          data and the choices made while building the system.{" "}
          <Link
            to="https://teachablemachine.withgoogle.com/train"
            className="text-blue-400 underline"
          >
            Try out teachable machine by google! (this is offsite)
          </Link>
        </p>
      </LessonSection>

      <LessonSection title="Where it comes from">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Missing data:</strong> if some groups are barely represented, the system
            performs worse for them.
          </li>
          <li>
            <strong>Historical data:</strong> if past decisions were unfair, a model trained on them
            learns to repeat the pattern.
          </li>
          <li>
            <strong>Human labels:</strong> people who label data or rate answers bring their own
            assumptions.
          </li>
          <li>
            <strong>The goal itself:</strong> a system may optimize something easy to measure that
            is a poor stand-in for what matters.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Real examples">
        <p>
          In the 2018 Gender Shades study, researchers tested commercial systems that guess gender
          from a photo of a face. Error rates were at most 0.8% for lighter-skinned men but reached
          34.7% for darker-skinned women.
        </p>
        <p>
          That same year, Reuters reported that Amazon had dropped an experimental hiring tool. It
          had learned from past resumes, mostly from men, and marked down resumes containing the
          word "women's".
        </p>
      </LessonSection>

      <LessonSection title="What we can do">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            Developers can test results separately for different groups instead of relying on one
            average score.
          </li>
          <li>
            Organizations can keep a person involved in decisions about jobs, loans, health, or
            school.
          </li>
          <li>
            You can ask who might be missing from an AI answer, and compare it with sources from
            other perspectives.
          </li>
        </ul>
        <p>
          Fairness has more than one definition, and improving one measure can worsen another. That
          is why people, not only math, need to be part of the decision.
        </p>
      </LessonSection>
    </>
  );
}
