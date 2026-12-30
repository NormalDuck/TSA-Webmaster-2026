import { LessonSection } from "@/components/course";
import { Link } from "react-router";

export default function InferenceEngines() {
  return (
    <>
      <LessonSection title="What is an inference engine?">
        <p>
          A downloaded model is only a file of weights. An <strong>inference engine</strong> is the
          program that loads the file, runs the math, and produces text. <strong>Inference</strong>{" "}
          simply means using a trained model.
        </p>
      </LessonSection>

      <LessonSection title="Two popular options">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>llama.cpp</strong> is an open-source engine built to run models efficiently on
            many kinds of hardware, including computers without a GPU. It gives you detailed
            control.
          </li>
          <li>
            <strong>Ollama</strong> is a simpler tool that downloads, manages, and runs models for
            you. It is a good place for beginners to start.
          </li>
        </ul>
        <p>
          If you prefer windows and buttons to a terminal, apps such as LM Studio offer a graphical
          interface.
        </p>
      </LessonSection>

      <LessonSection title="Try it with Ollama">
        <p>
          Install Ollama from its official website,{" "}
          <Link className="text-blue-400 underline" to="https://ollama.com">
            ollama.com
          </Link>
          . Then open a terminal and run a small model:
        </p>
        <pre className="whitespace-pre-wrap rounded-lg border border-white/10 bg-white/5 p-4 text-sm">
          <code>{`ollama run gemma3:1b`}</code>
        </pre>
        <p>
          The first run downloads the model, so it needs an internet connection and some free
          storage. After that, type a message to chat, and enter <code>/bye</code> to leave. These
          commands show the models you have and delete one you no longer need:
        </p>
        <pre className="whitespace-pre-wrap rounded-lg border border-white/10 bg-white/5 p-4 text-sm">
          <code>{`ollama list
ollama rm gemma3:1b`}</code>
        </pre>
        <p>
          Ollama also offers cloud models. If privacy is your reason for using it, make sure the
          model you pick runs locally.
        </p>
      </LessonSection>

      <LessonSection title="Try it with llama.cpp">
        <p>
          After installing llama.cpp, this command downloads a small model from Hugging Face and
          starts a chat:
        </p>
        <pre className="whitespace-pre-wrap rounded-lg border border-white/10 bg-white/5 p-4 text-sm">
          <code>{`llama-cli -hf ggml-org/gemma-3-1b-it-GGUF`}</code>
        </pre>
      </LessonSection>

      <LessonSection title="If something goes wrong">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>It is very slow:</strong> the model may not fit in your VRAM. Try a smaller one.
          </li>
          <li>
            <strong>It runs out of memory:</strong> close other programs, or reduce the context
            size.
          </li>
          <li>
            <strong>The answers are poor:</strong> very small models make more mistakes. Try a
            larger one if your hardware allows.
          </li>
        </ul>
        <p>
          Check each model's license before using it in a project, and ask permission before
          installing software on a school or family computer.
        </p>
      </LessonSection>
    </>
  );
}
