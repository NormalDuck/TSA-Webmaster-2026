import { LessonSection } from "@/components/course";

export default function Misinformation() {
  return (
    <>
      <LessonSection title="What is a deepfake?">
        <p>
          A deepfake is an image, video, or audio clip made or altered by AI to show something that
          did not happen. <strong>Misinformation</strong> is false information shared by mistake,
          while <strong>disinformation</strong> is spread on purpose to deceive. AI makes both
          faster and cheaper to produce.
        </p>
      </LessonSection>

      <LessonSection title="Real cases">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            In January 2024, voters in New Hampshire received robocalls with an AI-generated
            imitation of President Biden's voice telling them not to vote in the primary.
          </li>
          <li>
            In 2024, an employee of the engineering company Arup sent about $25 million to criminals
            after a video call in which the other participants were deepfakes of coworkers.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="How to check">
        <p>
          Older advice, such as counting fingers, is becoming less reliable as the tools improve.
          Focus on the source instead.
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Stop</strong> before you share, especially if the post makes you angry or
            afraid.
          </li>
          <li>
            <strong>Investigate</strong> who posted it and whether they are trustworthy.
          </li>
          <li>
            <strong>Find</strong> other coverage. A major event will be reported by more than one
            reliable outlet.
          </li>
          <li>
            <strong>Trace</strong> the clip to its original with a reverse image search.
          </li>
        </ul>
        <p>
          If someone you know calls urgently asking for money, hang up and call them back on a
          number you already have.
        </p>
      </LessonSection>

      <LessonSection title="The liar's dividend">
        <p>
          Deepfakes also cause a second problem: people can dismiss real evidence by claiming it is
          AI. The goal is not to doubt everything, but to check before believing or rejecting it.
        </p>
      </LessonSection>

      <LessonSection title="Deepfakes of real people">
        <p>
          Making a fake to humiliate, harass, or impersonate someone causes real harm. In the United
          States, the 2025 Take It Down Act makes it a crime to publish intimate images of someone
          without consent, including AI-made ones, and requires platforms to remove them within 48
          hours of a valid request. If this happens to you or a friend, save the links, report it,
          and tell an adult you trust.
        </p>
      </LessonSection>
    </>
  );
}
