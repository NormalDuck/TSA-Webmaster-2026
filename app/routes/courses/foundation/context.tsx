import { LessonSection } from "@/components/course";

export default function Context() {
  return (
    <>
      <LessonSection title="What is context?">
        <p>
          Context is everything the model can see when it writes a response: your current message,
          earlier messages in the chat, files you attached, and hidden instructions from the app,
          known as the <strong>system prompt</strong>. If something is not in the context and was
          not learned in training, the model does not know it.
        </p>
      </LessonSection>

      <LessonSection title="The context window">
        <p>
          Every model has a maximum amount of context, measured in tokens, called its{" "}
          <strong>context window</strong>. Think of it as a desk: you can spread out only so many
          papers before something has to be removed. Windows range from a few thousand tokens on
          small models to a million or more on some large ones.
        </p>
        <p>
          The model's own replies take up space too. When a chat grows too long, the app may drop or
          summarize older messages, or ask you to start a new chat.
        </p>
      </LessonSection>

      <LessonSection title="Context is not memory">
        <p>
          A model does not learn from your chat as you talk. The app sends the conversation back to
          the model with every new message, which makes it seem to remember. Some apps also have a
          memory feature, which saves notes about you and adds them to the context of later chats.
        </p>
      </LessonSection>

      <LessonSection title="More is not always better">
        <p>
          Models can miss details buried in the middle of very long inputs, and unrelated material
          can distract them. One relevant chapter often works better than an entire textbook.
        </p>
      </LessonSection>
    </>
  );
}
