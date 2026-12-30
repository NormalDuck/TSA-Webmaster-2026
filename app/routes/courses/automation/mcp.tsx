import { LessonSection } from "@/components/course";

export default function Mcp() {
  return (
    <>
      <LessonSection title="The problem it solves">
        <p>
          Imagine that every AI app needed a custom-built connection for every service: one for your
          calendar, one for your files, and one for your design tool. Five apps and ten services
          could mean 50 separate connections.
        </p>
        <p>
          The <strong>Model Context Protocol</strong>, or MCP, is a shared standard for these
          connections. A service can build one MCP server, and any app that supports MCP can use it.
          The official documentation compares it to a USB-C port for AI.
        </p>
      </LessonSection>

      <LessonSection title="Where it came from">
        <p>
          Anthropic introduced MCP as an open standard in November 2024. It is now supported by many
          AI products, including Claude, ChatGPT, and Visual Studio Code.
        </p>
      </LessonSection>

      <LessonSection title="The main parts">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Host:</strong> the AI app you use
          </li>
          <li>
            <strong>Client:</strong> the part inside the host that manages one connection
          </li>
          <li>
            <strong>Server:</strong> the program that offers a service's abilities to the AI
          </li>
        </ul>
      </LessonSection>

      <LessonSection title="What a server can offer">
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            <strong>Tools</strong> are actions, such as creating a calendar event.
          </li>
          <li>
            <strong>Resources</strong> are information to read, such as a file.
          </li>
          <li>
            <strong>Prompts</strong> are reusable templates for common tasks.
          </li>
        </ul>
        <p>
          MCP builds on tool calling from the last lesson. Tool calling is how a model asks for an
          action, and MCP is a standard way to connect the tools.
        </p>
      </LessonSection>

      <LessonSection title="Stay safe">
        <p>
          A standard connection is not automatically a trustworthy one. An MCP server can run code
          on your computer or see the data you send it.
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>Install servers only from sources you trust.</li>
          <li>Give read-only access when that is enough.</li>
          <li>Read what an action will do before you approve it.</li>
          <li>Remove servers you no longer use.</li>
        </ul>
      </LessonSection>
    </>
  );
}
