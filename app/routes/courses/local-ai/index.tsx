import { CoursePage } from "@/components/course";
import CloudVsLocal from "./cloud-vs-local";
import Quantization from "./quantization";
import Hardware from "./hardware";
import InferenceEngines from "./inference-engines";

const lessons = {
  "cloud-vs-local": CloudVsLocal,
  quantization: Quantization,
  hardware: Hardware,
  "inference-engines": InferenceEngines,
};

export function meta() {
  return [{ title: "Local AI & Hardware | wAIve" }];
}

export default function LocalAi() {
  return <CoursePage slug="local-ai" lessons={lessons} />;
}
