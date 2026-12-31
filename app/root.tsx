import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./global.css";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getLevel, getXp } from "@/lib/gamification";
import { useCourseCompletion } from "~/store/couse-completion";

export function Layout({ children }: { children: React.ReactNode }) {
  const xp = useCourseCompletion(getXp);
  const level = getLevel(xp);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="dark">
        <nav className="bg-background/60 backdrop-blur-xs sticky top-0 z-40 max-w-none px-5 md:px-10 border-white/10 border-b grid grid-cols-2 items-center gap-y-3 py-3 md:grid-cols-3 md:py-5">
          <Link to="/" className="justify-self-start font-heading font-extrabold text-2xl">
            wAIve
          </Link>
          <div className="order-last col-span-2 justify-self-center flex gap-5 md:order-none md:col-span-1">
            <Link className="hover:bg-white/10 p-1 duration-500 rounded-sm" to="/courses">
              Courses
            </Link>
            <Link className="hover:bg-white/10 p-1 duration-500 rounded-sm " to="/progress">
              Progress
            </Link>
            <Link className="hover:bg-white/10 p-1 duration-500 rounded-sm" to="/references">
              References
            </Link>
          </div>
          <Progress value={level.percent} className="justify-self-end w-24 gap-x-2 gap-y-1 sm:w-40">
            <ProgressLabel>Level {level.number}</ProgressLabel>
            <ProgressValue>{() => `${xp} XP`}</ProgressValue>
          </Progress>
        </nav>
        <TooltipProvider>{children}</TooltipProvider>
        <footer className="p-10 border-t border-white/10 mt-4 bg-white/5">
          &copy; 2027 wAIve. All Rights Reserved
        </footer>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
