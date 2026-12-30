import { CoursePage } from "@/components/course";
import HuggingFace from "./hugging-face";
import PromptInjection from "./prompt-injection";
import GoodPractices from "./good-practices";

const lessons = {
  "hugging-face": HuggingFace,
  "prompt-injection": PromptInjection,
  "good-practices": GoodPractices,
};

export function meta() {
  return [{ title: "AI Safety & Security | wAIve" }];
}

export default function Warnings() {
  return <CoursePage slug="warnings" lessons={lessons} />;
}
