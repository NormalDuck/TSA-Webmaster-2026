import { Button } from "@/components/ui/button";
import type { Route } from "../+types/root";
import { ArrowRight, ListPlusIcon } from "lucide-react";
import { LIPSUM } from "@/lib/lipsum";

// oxlint-disable-next-line no-empty-pattern
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}
export default function Home() {
  return (
    <div className="flex flex-col gap-10 my-10 mx-20">
      <div className="flex flex-row gap-5 justify-center max-w-7xl">
        <div className="flex gap-5 flex-col">
          <h1 className="flex justify-center text-5xl text-white font-bold tracking-tight">
            The wAIve of information you'll learn in the world of AI.{" "}
          </h1>

          <p className="text-gray-300 text-2xl">
            wAIve teaches you high school level AI with foundationpal AI concepts, tools,
            techinques, and ethical AI usage all within one course. Most importantly, it is FREE!
          </p>

          <div className="flex gap-5 bottom bottom-0">
            <Button>
              Get Started Today
              <ArrowRight />{" "}
            </Button>
            <Button variant="secondary">Learn more</Button>
          </div>
        </div>

        <div className="flex h-64 w-full max-w-md items-center justify-center rounded-xl border border-white/10 bg-white/5 p-4">
          {" "}
          placeholder
        </div>
      </div>

      <p className="flex justify-center text-5xl">Course breakdown</p>

      <div className="grid grid-cols-2 gap-5">
        <Card title="AI Foundations" body={LIPSUM} />
        <Card title="Ethics in AI" body={LIPSUM} />
        <Card title="How to use AI" body={LIPSUM} />
        <Card title="AI workflows and Automations" body={LIPSUM} />
      </div>

      <p className="flex justify-center text-5xl">Trusted by leading instutions</p>
      <p className="flex justify-center text-5xl">What people have to say</p>
    </div>
  );
}
function Card({ body, title }: { title: string; body: string }) {
  return (
    <div className="flex flex-col border border-white/10 bg-white/5 rounded-xl p-5 gap-2 hover:border-white/20 transition-all duration-300 hover:shadow-amber-50 ">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <p className="text-gray-200">{body}</p>
    </div>
  );
}
