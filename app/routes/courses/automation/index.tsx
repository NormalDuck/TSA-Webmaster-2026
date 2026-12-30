import { CoursePage } from "@/components/course";
import Agents from "./agents";
import Providers from "./providers";
import ToolCalling from "./tool-calling";
import Mcp from "./mcp";
import Skills from "./skills";
import Plugins from "./plugins";
import Subagents from "./subagents";
import Orchestrator from "./orchestrator";

const lessons = {
  agents: Agents,
  providers: Providers,
  "tool-calling": ToolCalling,
  mcp: Mcp,
  skills: Skills,
  plugins: Plugins,
  subagents: Subagents,
  orchestrator: Orchestrator,
};

export function meta() {
  return [{ title: "AI Workflows and Automations | wAIve" }];
}

export default function Automation() {
  return <CoursePage slug="automation" lessons={lessons} />;
}
