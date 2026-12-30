export type CourseSlug = "foundation" | "ethics" | "tools" | "automation" | "warnings" | "local-ai";

export interface Course {
  slug: CourseSlug;
  title: string;
  description: string;
  lessons: Array<{ id: string; title: string }>;
}

export const COURSES: Array<Course> = [
  {
    slug: "foundation",
    title: "AI Foundations",
    description:
      "What AI actually is, how it learns from data, and how large language models work.",
    lessons: [
      { id: "introduction", title: "What AI is and isn't" },
      { id: "llms", title: "Large language models" },
      { id: "tokens", title: "Tokens: how AI reads text" },
      { id: "context", title: "Context: what AI can keep in mind" },
      { id: "weights", title: "Weights: where learning is stored" },
    ],
  },
  {
    slug: "ethics",
    title: "Ethics in AI",
    description:
      "Where AI bias comes from, who owns what it generates, its real-world costs, and how to use it honestly.",
    lessons: [
      { id: "bias", title: "Bias and fairness" },
      { id: "responsible-use", title: "Privacy and honest use" },
      { id: "copyright", title: "Training data, copyright, and attribution" },
      { id: "environmental-impact", title: "Energy, water, and compute costs" },
      { id: "misinformation", title: "Deepfakes and misinformation" },
      { id: "accountability", title: "Who's responsible when AI fails?" },
      { id: "overreliance", title: "Critical thinking and over-reliance" },
    ],
  },
  {
    slug: "tools",
    title: "How to use AI",
    description:
      "Practical skills for everyday chatbots: structure your prompts, iterate on outputs, pick the right model, and verify before you rely on the answer.",
    lessons: [
      { id: "prompting", title: "Writing good prompts" },
      { id: "iterating", title: "Iterating and pushing back" },
      { id: "context-management", title: "Managing context and attachments" },
      { id: "model-selection", title: "Picking the right model or mode" },
      { id: "verifying", title: "Checking AI answers" },
      { id: "when-not-to-use", title: "When not to use AI" },
    ],
  },
  {
    slug: "local-ai",
    title: "Local AI & Hardware",
    description:
      "How to run AI models on your own computer, what hardware you need, and how quantization shrinks models to fit.",
    lessons: [
      { id: "cloud-vs-local", title: "Cloud APIs vs. running locally" },
      { id: "quantization", title: "Quantization: shrinking models" },
      { id: "hardware", title: "GPUs, VRAM, and small devices" },
      { id: "inference-engines", title: "Running a model with Ollama or llama.cpp" },
    ],
  },
  {
    slug: "automation",
    title: "AI Workflows and Automations",
    description:
      "Go beyond the chatbot: how AI agents use tools, connect to other apps, and work together to finish multi-step tasks.",
    lessons: [
      { id: "agents", title: "What is an AI agent?" },
      { id: "providers", title: "Model providers" },
      { id: "tool-calling", title: "Tool calling: how agents take action" },
      { id: "mcp", title: "Model Context Protocol (MCP)" },
      { id: "skills", title: "Skills: reusable instructions" },
      { id: "plugins", title: "Plugins: packaged add-ons" },
      { id: "subagents", title: "Subagents: splitting up work" },
      { id: "orchestrator", title: "Orchestrators: coordinating agents" },
    ],
  },
  {
    slug: "warnings",
    title: "AI Safety & Security",
    description:
      "AI agents can be powerful, but giving them full access to your computer comes with real risks. Learn what goes wrong and how to stay safe.",
    lessons: [
      { id: "hugging-face", title: "The 2026 Hugging Face breach" },
      { id: "prompt-injection", title: "Prompt injection & runaway agents" },
      { id: "good-practices", title: "Sandboxing & good practices" },
    ],
  },
];

export function getCourse(slug: CourseSlug) {
  return COURSES.find((course) => course.slug === slug)!;
}
