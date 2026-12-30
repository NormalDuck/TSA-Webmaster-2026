import { LessonSection } from "@/components/course";

export default function ResponsibleUse() {
  return (
    <>
      <LessonSection title="Protect your information">
        <p>
          Treat a chatbot like an online service, not a private diary. Depending on the app and your
          settings, chats may be stored, reviewed by staff, or used to train future models.
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            Do not share passwords, ID numbers, home addresses, or medical and financial records.
          </li>
          <li>Do not upload other people's photos, messages, or work without their permission.</li>
          <li>Check the privacy settings for an option to turn off training on your chats.</li>
          <li>
            Check the age requirement. Many services need a parent's permission if you are under 18.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Be honest about AI help">
        <p>
          Rules differ between teachers, schools, and competitions. One class may allow AI for
          brainstorming while another bans it entirely. Read the policy first, and ask if it is
          unclear.
        </p>
        <p>
          When AI is allowed, say how you used it. For example: "I used a chatbot to suggest an
          outline and check grammar. I wrote the draft and verified the sources myself."
        </p>
      </LessonSection>

      <LessonSection title="Helping versus replacing">
        <p>
          Asking AI to explain a concept, quiz you, or point out weak spots supports your learning.
          Handing in its answer as your own misrepresents what you can do. A useful test is whether
          you could explain the work without the AI in front of you.
        </p>
      </LessonSection>

      <LessonSection title="Do not rely on AI detectors">
        <p>
          Tools that claim to detect AI writing make mistakes in both directions, and research has
          found that some wrongly flag writing by non-native English speakers more often. Keep your
          drafts, notes, and version history so you can show how your work developed.
        </p>
      </LessonSection>
    </>
  );
}
