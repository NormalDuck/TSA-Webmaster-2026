import { LessonSection } from "@/components/course";

export default function CloudVsLocal() {
  return (
    <>
      <LessonSection title="Two places a model can run">
        <p>
          When you use a typical chatbot, your message travels over the internet to a company's data
          center, where the model runs. That is <strong>cloud AI</strong>. With{" "}
          <strong>local AI</strong>, you download the model and run it on your own computer or
          phone.
        </p>
        <p>
          Apps can also reach a cloud model through an <strong>API</strong>, a way for one program
          to send requests to another.
        </p>
      </LessonSection>

      <LessonSection title="Why use the cloud?">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>You get the largest and most capable models.</li>
          <li>It works on almost any device, even an old laptop.</li>
          <li>The company handles updates and maintenance.</li>
        </ul>
        <p>
          The downsides are that your data leaves your device, you need an internet connection, and
          you may face fees, usage limits, or sudden changes to the service.
        </p>
      </LessonSection>

      <LessonSection title="Why run locally?">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Prompts can stay on your own device.</li>
          <li>It works offline once the model is downloaded.</li>
          <li>
            There is no charge per message, although you pay for the hardware and electricity.
          </li>
          <li>You choose the model, and it does not change unless you change it.</li>
        </ul>
        <p>
          The downsides are that you need capable hardware, you do the setup, and models small
          enough for a home computer are usually weaker than the best cloud models.
        </p>
      </LessonSection>

      <LessonSection title="Local does not always mean private">
        <p>
          An app that runs a model locally may still collect usage data, search the web, or offer
          cloud models in the same menu. Check its settings, and download from trusted sources.
        </p>
      </LessonSection>

      <LessonSection title="Which should you choose?">
        <p>
          Local AI suits private notes, offline work, and experimenting. The cloud suits difficult
          tasks and weak hardware. Many people use both.
        </p>
      </LessonSection>
    </>
  );
}
