import { LessonSection } from "@/components/course";

export default function Providers() {
  return (
    <>
      <LessonSection title="What is a model provider?">
        <p>
          A <strong>model provider</strong> is a company that runs AI models and lets other apps use
          them. When a homework app or a store's website has an AI assistant, it is often sending
          your message to a model from a provider behind the scenes.
        </p>
      </LessonSection>

      <LessonSection title="Types of providers">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Model developers</strong> offer the models they build. Examples are OpenAI,
            Anthropic, and Google.
          </li>
          <li>
            <strong>Cloud platforms</strong> offer models from several companies in one place.
            Examples are Amazon Bedrock and Microsoft Foundry.
          </li>
          <li>
            <strong>Open-model hosts</strong> run open-weight models so you do not need your own
            hardware.
          </li>
          <li>
            <strong>Routers</strong> give you one connection that reaches many providers. OpenRouter
            is an example.
          </li>
          <li>
            <strong>Your own computer</strong> can act as the provider if you run a local model.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="How apps connect">
        <p>
          An app sends a request to the provider's API with the messages, the model name, and a
          secret <strong>API key</strong>. The key identifies the account that pays. A chatbot
          subscription and API access are often billed separately.
        </p>
      </LessonSection>

      <LessonSection title="Keep your key secret">
        <p>
          Anyone who has your API key can spend your money. Never put it in website code, a public
          GitHub repository, or a screenshot. Set a spending limit, and if a key leaks, cancel it
          immediately and create a new one.
        </p>
      </LessonSection>

      <LessonSection title="What to compare">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Quality</strong> on your actual task
          </li>
          <li>
            <strong>Price</strong> for input and output tokens
          </li>
          <li>
            <strong>Speed</strong> and reliability
          </li>
          <li>
            <strong>Privacy:</strong> how long data is stored and whether it is used for training
          </li>
          <li>
            <strong>Features</strong> such as image input or tool calling
          </li>
        </ul>
        <p>
          Designing your app so that the provider can be swapped helps if prices change or a model
          is retired.
        </p>
      </LessonSection>
    </>
  );
}
