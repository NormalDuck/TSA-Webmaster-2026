import { buttonVariants } from "@/components/ui/button";
import type { Route } from "./+types/home";
import { ArrowRight } from "lucide-react";
import { COURSES } from "@/lib/courses";
import { LIPSUM } from "@/lib/lipsum";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router";

// oxlint-disable-next-line no-empty-pattern
export function meta({}: Route.MetaArgs) {
  return [
    { title: "wAIve | Learn AI for free" },
    {
      name: "description",
      content: "Free, high school level lessons on AI concepts, tools, and ethics.",
    },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col gap-10 my-10 ">
      <div className="flex flex-col lg:flex-row gap-5 justify-center max-w-7xl mx-5 md:mx-20">
        <div className="flex gap-5 flex-col ">
          <h1 className="flex justify-center text-5xl text-white font-bold tracking-tight animate-show-slow">
            The wAIve of information you'll learn in the world of AI
          </h1>

          <p className="text-gray-300 text-2xl delay-75 animate-show-slow">
            wAIve teaches you high school level AI with foundational AI concepts, tools, techniques,
            and ethical AI usage all within one course. Most importantly, it is FREE!
          </p>

          <div className="flex gap-5 ">
            <Link to="/courses" className={cn(buttonVariants(), "motion-safe:animate-bounce")}>
              Get Started Today
              <ArrowRight />
            </Link>

            <a href="#course-breakdown" className={buttonVariants({ variant: "secondary" })}>
              Learn more
            </a>
          </div>
        </div>
      </div>

      <p className="text-4xl mx-10 delay-100 animate-show-slow">Trusted by leading institutions</p>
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

      <h2 id="course-breakdown" className="scroll-mt-20 text-center text-5xl">
        Course breakdown
      </h2>

      <div className="grid md:grid-cols-2">
        {COURSES.map(({ slug, title, description }) => (
          <Card key={slug} title={title} body={description} />
        ))}
      </div>

      {/*<p className="flex justify-center text-5xl">What people have to say</p>*/}
      <div className="@container flex justify-center flex-row mx-5 md:mx-30">
        <div className="font-bold tracking-tight flex flex-row items-center gap-[2cqw] text-nowrap text-[2cqw]">
          Our survey says <p className="font-extrabold text-[7cqw]">97%</p>
          said wAIve helped them get a foundational understanding
        </div>
      </div>

      <Separator />
      <i className="mx-5 md:mx-20">"{LIPSUM}" &mdash; Junjie Huang, Founder of wAIve</i>
      <Separator />
      <div className="mx-5 md:mx-20">
        What are you waiting for?{" "}
        <Link to="/courses" className={buttonVariants()}>
          Get Started Today
        </Link>
      </div>
    </div>
  );
}

function Card({ body, title }: { title: string; body: string }) {
  return (
    <div className="flex flex-col border border-white/10 bg-white/5 p-5 gap-2 hover:border-white/20 transition-all duration-300 hover:shadow-sm hover:shadow-amber-50">
      <h3 className="flex justify-center text-2xl font-bold tracking-tight">{title}</h3>
      <p className="flex justify-center text-gray-200">{body}</p>
    </div>
  );
}
