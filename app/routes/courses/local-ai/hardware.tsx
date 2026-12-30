import { LessonSection } from "@/components/course";

export default function Hardware() {
  return (
    <>
      <LessonSection title="Why GPUs?">
        <p>
          A computer's main processor, the <strong>CPU</strong>, has a small number of powerful
          cores that handle many kinds of work. A graphics card, or <strong>GPU</strong>, has
          thousands of simpler cores that do similar math at the same time. AI is mostly a huge
          amount of repeated multiplication and addition, so GPUs are a natural fit.
        </p>
      </LessonSection>

      <LessonSection title="VRAM is the main limit">
        <p>
          <strong>VRAM</strong> is the memory built into a graphics card. For the best speed, the
          whole model should fit inside it. If it does not, part of the model moves to regular
          memory (RAM), and responses can become much slower.
        </p>
        <p>
          You need room for the model plus some extra for the context. Long chats and large
          documents use more memory.
        </p>
      </LessonSection>

      <LessonSection title="A rough guide for 4-bit models">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>4 GB of free memory:</strong> models with about 1 to 4 billion weights
          </li>
          <li>
            <strong>8 GB:</strong> about 7 to 9 billion
          </li>
          <li>
            <strong>16 GB:</strong> about 12 to 20 billion
          </li>
          <li>
            <strong>24 GB:</strong> about 24 to 32 billion
          </li>
        </ul>
        <p>These are estimates. Always check the file size of the exact model you plan to use.</p>
      </LessonSection>

      <LessonSection title="Other kinds of hardware">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Shared memory:</strong> on Apple silicon Macs and some PCs, the CPU and GPU
            share one pool of memory, so larger models can fit without a separate graphics card.
          </li>
          <li>
            <strong>NPUs:</strong> many new phones and laptops include a chip that runs small AI
            features while using little power.
          </li>
          <li>
            <strong>CPU only:</strong> small models can run without a GPU, just more slowly.
          </li>
          <li>
            <strong>Small devices:</strong> a board like a Raspberry Pi can run very small models,
            which is useful for learning and simple projects.
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="Before you buy anything">
        <p>
          Try a small model on the computer you already have. It costs nothing and shows you whether
          you need more.
        </p>
      </LessonSection>
    </>
  );
}
