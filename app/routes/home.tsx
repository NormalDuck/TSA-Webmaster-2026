import { Button } from "@/components/ui/button";
import type { Route } from "../+types/root";
import { ArrowRight } from "lucide-react";
import { LIPSUM } from "@/lib/lipsum";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router";

// oxlint-disable-next-line no-empty-pattern
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col gap-10 my-10 ">
      <div className="flex flex-row gap-5 justify-center max-w-7xl mx-20">
        <div className="flex gap-5 flex-col ">
          <h1 className="flex justify-center text-5xl text-white font-bold tracking-tight animate-show-slow">
            The wAIve of information you'll learn in the world of AI
          </h1>

          <p className="text-gray-300 text-2xl delay-75 animate-show-slow">
            wAIve teaches you high school level AI with foundationpal AI concepts, tools,
            techinques, and ethical AI usage all within one course. Most importantly, it is FREE!
          </p>

          <div className="flex gap-5 bottom bottom-0">
            <Link to="/courses">
              <Button className="motion-safe:animate-bounce">
                Get Started Today
                <ArrowRight />{" "}
              </Button>
            </Link>

            <Button variant="secondary">Learn more</Button>
          </div>
        </div>

        <div className="flex h-64 w-full max-w-md items-center justify-center rounded-xl border border-white/10 bg-white/5 p-4">
          placeholder
        </div>
      </div>

      <p className="text-4xl mx-10 delay-100 animate-show-slow">Trusted by leading instutions</p>
      <div className="flex h-20 flex-row divide-x divide-white/10 bg-white/5 border border-white/10">
        <div className="flex justify-center items-center w-full shrink h-full hover:bg-white/8 transition-all duration-500">
          Seattle Public Schools
        </div>
        <div className="flex justify-center items-center w-full shrink h-full hover:bg-white/8 transition-all duration-500">
          Khan Academy
        </div>
        <div className="flex justify-center items-center w-full shrink h-full hover:bg-white/8 transition-all duration-500">
          Loreium Ipsum
        </div>
        <div className="flex justify-center items-center w-full shrink h-full hover:bg-white/8 transition-all duration-500">
          Loreium Ipsum
        </div>
        <div className="flex justify-center items-center w-full shrink h-full hover:bg-white/8 transition-all duration-500">
          Loreium Ipsum
        </div>
      </div>

      <p className="flex justify-center text-5xl">Course breakdown</p>

      <div className="grid grid-cols-2">
        <Card title="AI Foundations" body={LIPSUM} />
        <Card title="Ethics in AI" body={LIPSUM} />
        <Card title="How to use AI" body={LIPSUM} />
        <Card title="AI workflows and Automations" body={LIPSUM} />
      </div>

      {/*<p className="flex justify-center text-5xl">What people have to say</p>*/}
      <div className="@container flex justify-center flex-row mx-30">
        <div className="font-bold tracking-tight flex flex-row items-center gap-[2cqw] text-nowrap text-[2cqw]">
          Our survey says <p className="font-extrabold text-[7cqw]">97%</p>
          said wAIve helped them get a foundational understanding
        </div>
      </div>

      <Separator />
      <i className="mx-20">
        "{LIPSUM}" &mdash; <i>Junjie Huang, Founder of wAIve</i>
      </i>
      <Separator />
      <div className="mx-20">
        What are you waiting for? <Button>Get Started Today.</Button>{" "}
      </div>
    </div>
  );
}

function Card({ body, title }: { title: string; body: string }) {
  return (
    <div className="flex flex-col border border-white/10 bg-white/5 p-5 gap-2 hover:border-white/20 transition-all duration-300 hover:shadow-amber-50 ">
      <h2 className="flex justify-center text-2xl font-bold tracking-tight">{title}</h2>
      <p className="flex justify-center text-gray-200">{body}</p>
    </div>
  );
}
