import { LessonSection } from "@/components/course";

export default function Llms() {
  return (
    <>
      <LessonSection title="What are large language models?">
        <p>
          In the previous lesson we discussed what AI is and how the term now often refers to large
          language models, or LLMs. An LLM is a program trained on a huge amount of text to do one
          core task: predict what text comes next.
        </p>
        <p>
          If you type "The capital of France is", the model gives "Paris" a very high probability,
          because that pattern showed up many times in its training. It adds the word, then predicts
          again, over and over, until it has a full answer.
        </p>
      </LessonSection>

      <LessonSection title="How they are trained">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Pretraining:</strong> the model reads text from books, websites, and code,
            guessing the next piece each time. Every wrong guess slightly adjusts the model.
          </li>
          <li>
            <strong>Fine-tuning:</strong> the model practices on example conversations so that it
            answers questions instead of only continuing text.
          </li>
          <li>
            <strong>Feedback:</strong> people, and sometimes other AI models, rate its responses.
            The model is adjusted to produce more of the answers that were rated highly.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title='Why "large"?'>
        <p>
          Large refers to the number of adjustable values inside the model, called weights or
          parameters. Small models have a few billion, and the biggest have hundreds of billions or
          more. Most modern LLMs use a design called the transformer, introduced by Google
          researchers in 2017, which lets a model weigh how every word in a passage relates to the
          others.
        </p>
      </LessonSection>

      <LessonSection title="Why they get things wrong">
        <p>
          An LLM is trained to produce likely text, and likely text is not always true text. When it
          lacks the right information, it can still write a confident, well-worded answer that is
          false. This is called a <strong>hallucination</strong>. Good writing from an AI is not
          evidence that it is correct.
        </p>
      </LessonSection>
    </>
  );
}
