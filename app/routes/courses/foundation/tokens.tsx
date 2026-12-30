import { LessonSection } from "@/components/course";
import { Link } from "react-router";

export default function Tokens() {
  return (
    <>
      <LessonSection title="What is a token?">
        <p>
          AI models do not read letters or words the way we do. Text is first split into small
          chunks called <strong>tokens</strong>. A token can be a whole word, part of a word, a
          punctuation mark, or a space attached to a word.
        </p>
        <p>
          A common word like "cat" is usually one token, while a longer word like "unbelievable" may
          be split into several. Every model family has its own way of splitting text, so the exact
          count varies.{" "}
          <Link
            className="underline text-blue-400"
            to="https://developers.openai.com/api/docs/tokenizer"
          >
            Try it out yourself (opens a external website)
          </Link>
        </p>
      </LessonSection>

      <LessonSection title="Tokens become numbers">
        <p>
          Each token has an ID number in the model's vocabulary. The model turns those IDs into
          lists of numbers that represent meaning, does its math on them, and picks an ID for the
          next token. That ID is turned back into text, which is why chatbot answers appear a few
          characters at a time.
        </p>
      </LessonSection>

      <LessonSection title="A quick estimate">
        <p>
          In English, one token is about four characters, or three quarters of a word. A 750-word
          essay is therefore around 1,000 tokens. Code, rare words, and many other languages often
          need more tokens for the same amount of meaning.
        </p>
      </LessonSection>

      <LessonSection title="Why tokens matter">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Cost:</strong> developers usually pay for each token sent to a model and each
            token it writes.
          </li>
          <li>
            <strong>Speed:</strong> longer answers take longer, because they are written token by
            token.
          </li>
          <li>
            <strong>Limits:</strong> a model can only handle a certain number of tokens at once,
            which is the topic of the next lesson.
          </li>
          <li>
            <strong>Odd mistakes:</strong> a model sees chunks rather than letters, which is one
            reason it may struggle to count the letters in a word.
          </li>
        </ul>
      </LessonSection>
    </>
  );
}
