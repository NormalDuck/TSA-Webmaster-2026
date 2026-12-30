import { CoursePage } from "@/components/course";
import Bias from "./bias";
import ResponsibleUse from "./responsible-use";
import Copyright from "./copyright";
import EnvironmentalImpact from "./environmental-impact";
import Misinformation from "./misinformation";
import Accountability from "./accountability";
import Overreliance from "./overreliance";

const lessons = {
  bias: Bias,
  "responsible-use": ResponsibleUse,
  copyright: Copyright,
  "environmental-impact": EnvironmentalImpact,
  misinformation: Misinformation,
  accountability: Accountability,
  overreliance: Overreliance,
};

export function meta() {
  return [{ title: "Ethics in AI | wAIve" }];
}

export default function Ethics() {
  return <CoursePage slug="ethics" lessons={lessons} />;
}
