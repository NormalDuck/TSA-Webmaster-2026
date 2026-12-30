import { CoursePage } from "@/components/course";
import Prompting from "./prompting";
import Iterating from "./iterating";
import ContextManagement from "./context-management";
import ModelSelection from "./model-selection";
import Verifying from "./verifying";
import WhenNotToUse from "./when-not-to-use";

const lessons = {
  prompting: Prompting,
  iterating: Iterating,
  "context-management": ContextManagement,
  "model-selection": ModelSelection,
  verifying: Verifying,
  "when-not-to-use": WhenNotToUse,
};

export function meta() {
  return [{ title: "How to use AI | wAIve" }];
}

export default function Tools() {
  return <CoursePage slug="tools" lessons={lessons} />;
}
