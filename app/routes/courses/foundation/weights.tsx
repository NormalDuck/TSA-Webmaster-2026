import { LessonSection } from "@/components/course";

export default function Weights() {
  return (
    <>
      <LessonSection title="What are weights?">
        <p>
          Weights are the numbers inside a model that control how it turns input into output.
          Picture billions of tiny dials. Each one affects how strongly one signal influences the
          next, and together they hold everything the model picked up in training.
        </p>
        <p>
          The word <strong>parameters</strong> is often used to mean the same thing. An "8B" model
          has about 8 billion of them.
        </p>
      </LessonSection>

      <LessonSection title="How training sets them">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>The weights begin as random numbers, so the first predictions are nonsense.</li>
          <li>The model guesses the next token, and the guess is compared with the real one.</li>
          <li>
            An algorithm works out how each weight contributed to the error and nudges it in a
            better direction.
          </li>
          <li>This repeats an enormous number of times until the predictions become useful.</li>
        </ul>
      </LessonSection>

      <LessonSection title="There is no database inside">
        <p>
          You cannot open the weights and find a page about World War II. Knowledge is spread across
          many numbers as patterns. This explains why a model can explain a common topic well but
          blur together the details of an obscure one, and why its sources should be checked.
        </p>
      </LessonSection>

      <LessonSection title="Frozen after training">
        <p>
          Once training ends, the weights normally stay fixed. The model will not know about events
          after its <strong>knowledge cutoff</strong> unless it is given new information, such as a
          web search result.
        </p>
      </LessonSection>

      <LessonSection title="Open and closed weights">
        <p>
          Some companies publish their weights so anyone can download and run the model. These are
          called <strong>open-weight</strong> models. Others keep the weights private and offer
          access only through an app or paid service. We return to this in the Local AI course.
        </p>
      </LessonSection>
    </>
  );
}
