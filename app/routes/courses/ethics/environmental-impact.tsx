import { LessonSection } from "@/components/course";

export default function EnvironmentalImpact() {
  return (
    <>
      <LessonSection title="AI runs on physical machines">
        <p>
          It is easy to picture AI floating in "the cloud", but every response comes from computers
          in a data center. Those machines need electricity, cooling, and hardware made from mined
          materials.
        </p>
      </LessonSection>

      <LessonSection title="Training and using">
        <p>
          <strong>Training</strong> a large model takes thousands of specialized chips running for
          weeks or months. <strong>Inference</strong>, meaning answering requests, takes far less
          energy each time but happens constantly for millions of people, so the total adds up.
        </p>
      </LessonSection>

      <LessonSection title="The numbers">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            The International Energy Agency (IEA) estimated that data centers used about 415
            terawatt-hours in 2024, or 1.5% of the world's electricity. This covers all data center
            use, not only AI.
          </li>
          <li>
            In 2025, the IEA projected that this would more than double to about 945 terawatt-hours
            by 2030, with AI as the biggest reason for the growth.
          </li>
          <li>
            Google estimated in 2025 that a typical Gemini text prompt uses 0.24 watt-hours of
            electricity and 0.26 milliliters of water, about five drops. This is the company's own
            figure and does not represent every prompt.
          </li>
        </ul>
        <p>
          One text prompt is small. Longer reasoning tasks, and especially video generation, can use
          much more, and few companies publish detailed numbers.
        </p>
      </LessonSection>

      <LessonSection title="Local effects">
        <p>
          A global average hides what happens in one town. A large data center can strain the local
          power grid or water supply, particularly in dry regions. The impact also depends on
          whether the electricity comes from fossil fuels or cleaner sources.
        </p>
      </LessonSection>

      <LessonSection title="What helps">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            Companies can use efficient chips and models, cleaner power, and publish their real
            usage.
          </li>
          <li>Communities can ask for clear information before a data center is built.</li>
          <li>
            You can choose a smaller model for simple tasks and avoid generating images or videos
            you do not need.
          </li>
        </ul>
      </LessonSection>
    </>
  );
}
