import { env } from "cloudflare:workers";
import type { Route } from "../+types/root";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LIPSUM } from "@/lib/lipsum";

const PARTNERS = [
  "Databricks",
  "Stanford",
  "MIT",
  "NVIDIA",
  "Harvard",
  "OpenStax",
  "Khan Academy",
  "Coursera",
];

// oxlint-disable-next-line no-empty-pattern
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export function loader() {
  return { message: env.VALUE_FROM_CLOUDFLARE };
}

export default function Home() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <p className="flex justify-center text-5xl">The wAIve of information you'll learn</p>

      <div className="grid grid-cols-3 gap-3">
        <Card className="hover:border-primary transition-all duration-200 primary-foreground border-5">
          <CardHeader>Reliable</CardHeader>
          <CardContent>{LIPSUM}</CardContent>
        </Card>
        <Card className="hover:border-primary transition-all duration-200 primary-foreground border-5">
          <CardHeader>Helpful</CardHeader>
          <CardContent>{LIPSUM}</CardContent>
        </Card>
        <Card className="hover:border-primary transition-all duration-200 primary-foreground border-5">
          <CardHeader>Lol</CardHeader>
          <CardContent>{LIPSUM}</CardContent>
        </Card>
      </div>

      <p className="flex justify-center text-5xl">Trusted by leading instutions</p>
      <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
        {PARTNERS.map((name) => (
          <span
            key={name}
            className="text-xl font-semibold text-muted-foreground/70 transition-colors hover:text-foreground hover:text-shadow-xl text-shadow-accent"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
