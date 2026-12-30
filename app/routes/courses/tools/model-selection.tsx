import { LessonSection } from "@/components/course";

export default function ModelSelection() {
  return (
    <>
      <LessonSection title="Not all models are the same">
        <p>
          Most AI companies offer several models or modes. Names change often, but the choices
          usually fall into the same few types.
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Fast models</strong> respond quickly and cost less. They suit simple questions,
            rewriting, and short summaries.
          </li>
          <li>
            <strong>Reasoning models</strong> work through a problem before answering. They are
            slower but stronger at math, code, and multi-step planning.
          </li>
          <li>
            <strong>Multimodal models</strong> can work with images, audio, or video as well as
            text.
          </li>
          <li>
            <strong>Specialized models</strong> are built for one job, such as creating images or
            transcribing speech.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Modes and tools">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Web search</strong> is for recent events, prices, and anything that needs a
            source.
          </li>
          <li>
            <strong>Research modes</strong> read many pages and write a longer report. You still
            need to check its citations.
          </li>
          <li>
            <strong>Code or data tools</strong> let the AI run real calculations, which is more
            reliable than having it predict the result.
          </li>
          <li>
            <strong>Study modes</strong> guide you with questions instead of giving the answer at
            once.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="How to choose">
        <p>
          Start with the default or fastest option. Move up if the answer is shallow or wrong, or if
          the task has many steps. Using the most powerful model for everything wastes time, usage
          limits, and energy.
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Fixing the grammar in an email: a fast model.</li>
          <li>Finding the error in a physics solution: a reasoning model.</li>
          <li>Learning what happened in the news this week: web search.</li>
          <li>Finding the average of 500 survey results: a data tool.</li>
        </ul>
      </LessonSection>

      <LessonSection title="Test it yourself">
        <p>
          Companies advertise with <strong>benchmarks</strong>, which are standardized tests for AI.
          They are helpful, but they may not match your needs. Give two models the same real task
          and compare the results.
        </p>
      </LessonSection>
    </>
  );
}
