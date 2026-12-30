import { LessonSection } from "@/components/course";

export default function Introduction() {
  return (
    <>
      <LessonSection title="Definition of AI">
        <p className="animate-in fade-in duration-700 slide-in-from-top-10">
          AI Stands for Artificial Intelligence, which a simulation of intelligence to complete
          tasks that tend to require human labor. This includes object detection (computer vision)
          or analyzing data. However, in the boom of AI, we often refer LLMs (Large Language Models)
          as artificial intelligence
        </p>
        <img
          className="rounded-lg animate-in blur-in duration-700"
          src="https://assets.ibm.com/is/image/ibm/diagram-comparing-ai-ml-deep-learning-gen-ai:16x9?fmt=png-alpha&dpr=on%2C1.5&wid=1536&hei=864"
          alt="AI Visualizations"
        />
        <caption>this is the definition of AI throughout the years</caption>
      </LessonSection>

      <LessonSection title="What can AI do now?">
        <p className="animate-in fade-in duration-700 slide-in-from-top-10">
          AI is integrated in our daily lives, whether you use AI chatbots like ChatGPT or Muse, or
          if you don't use it, you will still see things that fall into the AI category. Features
          including face recognition are examples of what AI can do today.
        </p>
      </LessonSection>
    </>
  );
}
