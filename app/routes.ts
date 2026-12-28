import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("courses", "routes/courses.tsx"),
  route("course-content", "routes/course-content.tsx"),
] satisfies RouteConfig;
