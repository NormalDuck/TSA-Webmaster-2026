import { LessonSection } from "@/components/course";

export default function Quantization() {
  return (
    <>
      <LessonSection title="The size problem">
        <p>
          A model is a very large collection of numbers called weights. Many are stored with 16 bits
          each, which is 2 bytes. A model with 8 billion weights therefore needs about 16 GB for the
          weights alone, more than many home graphics cards have.
        </p>
      </LessonSection>

      <LessonSection title="Rounding the numbers">
        <p>
          <strong>Quantization</strong> stores each weight with fewer bits. It is like rounding
          3.14159 to 3.14: you lose some precision, but the number is still useful and takes less
          space. It also resembles compressing a photo to make the file smaller.
        </p>
      </LessonSection>

      <LessonSection title="The math">
        <p>
          Size in gigabytes is roughly the number of weights in billions, multiplied by the bits per
          weight, divided by 8. For an 8 billion weight model:
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>16-bit:</strong> about 16 GB
          </li>
          <li>
            <strong>8-bit:</strong> about 8 GB
          </li>
          <li>
            <strong>4-bit:</strong> about 4 GB
          </li>
        </ul>
        <p>
          Real files are often a little larger, because some parts are kept at higher precision.
        </p>
      </LessonSection>

      <LessonSection title="What you give up">
        <p>
          At 8 bits, the difference is usually hard to notice. At 4 bits there is a small loss that
          many people accept. Below that, mistakes tend to become more obvious. The effect depends
          on the model and the task.
        </p>
        <p>
          A larger model at 4 bits often beats a smaller model at 16 bits when both take up the same
          memory.
        </p>
      </LessonSection>

      <LessonSection title="Reading the file name">
        <p>
          Local models are often shared as <strong>GGUF</strong> files with labels like{" "}
          <code>Q4_K_M</code> or <code>Q8_0</code>. The number after the Q is the approximate bits
          per weight, and the remaining letters describe the method. <code>Q4_K_M</code> is a common
          starting point.
        </p>
      </LessonSection>
    </>
  );
}
