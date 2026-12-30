import { index, route, prefix, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("progress", "routes/progress.tsx"),
  route("references", "routes/references.tsx"),
  ...prefix("courses", [
    index("routes/courses/index.tsx"),
    route("foundation", "routes/courses/foundation/index.tsx"),
    route("ethics", "routes/courses/ethics/index.tsx"),
    route("tools", "routes/courses/tools/index.tsx"),
    route("local-ai", "routes/courses/local-ai/index.tsx"),
    route("automation", "routes/courses/automation/index.tsx"),
    route("warnings", "routes/courses/warnings/index.tsx"),
  ]),
] satisfies RouteConfig;
