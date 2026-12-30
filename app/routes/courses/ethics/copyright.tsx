import { LessonSection } from "@/components/course";

export default function Copyright() {
  return (
    <>
      <LessonSection title="What models learn from">
        <p>
          Generative AI is trained on enormous collections of text, images, and other media, and
          much of that is protected by copyright. Many creators were never asked and were not paid.
          AI companies often argue that training is <strong>fair use</strong>, a part of US law that
          allows some uses without permission.
        </p>
      </LessonSection>

      <LessonSection title="What courts have said">
        <p>The law is still developing, and the outcome depends on the details of each case.</p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            In a 2025 case against Anthropic, a judge found that training on legally obtained books
            was fair use, but that keeping a library of pirated books was not. The company agreed to
            a $1.5 billion settlement with authors.
          </li>
          <li>
            In another 2025 case, a judge ruled against Ross Intelligence, which had used Thomson
            Reuters legal summaries to train a competing research tool.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Who owns AI output?">
        <p>
          In the United States, copyright requires a human author. A work made entirely by AI cannot
          be registered, and in March 2026 the Supreme Court declined to hear a case challenging
          that rule. If a person adds enough creative work of their own, that human part may be
          protected. Other countries have different rules.
        </p>
      </LessonSection>

      <LessonSection title="Giving credit">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            Cite AI when it contributed to your work, following your teacher's guidelines or a style
            such as MLA or APA.
          </li>
          <li>Cite the original source for facts. A chatbot's summary is not the source.</li>
          <li>Avoid asking for close copies of a living artist's work or a protected character.</li>
          <li>
            For projects you publish, look for material in the public domain or with a Creative
            Commons license, and follow its terms.
          </li>
        </ul>
        <p>This lesson is general information, not legal advice.</p>
      </LessonSection>
    </>
  );
}
