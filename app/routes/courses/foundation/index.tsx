import { CoursePage } from "@/components/course";
import Introduction from "./introduction";
import Llms from "./llms";
import Tokens from "./tokens";
import Context from "./context";
import Weights from "./weights";

const lessons = {
  introduction: Introduction,
  llms: Llms,
  tokens: Tokens,
  context: Context,
  weights: Weights,
};

export function meta() {
  return [{ title: "AI Foundations | wAIve" }];
}

export default function Foundation() {
  return <CoursePage slug="foundation" lessons={lessons} />;
}
