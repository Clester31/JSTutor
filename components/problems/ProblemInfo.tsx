import { ReactNode } from "react";
import { ProblemType } from "@/lib/types";

function formatText(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = /```([\s\S]*?)```|`([^`]+)`/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined) {
      nodes.push(
        <pre
          key={key++}
          className="my-1 overflow-x-auto rounded-md bg-zinc-900 p-3 font-mono text-sm whitespace-pre-wrap text-zinc-100 font-source-code-pro -mb-8"
        >
          {match[1].trim()}
        </pre>,
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <code
          key={key++}
          className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-sm text-zinc-100 font-source-code-pro"
        >
          {match[2]}
        </code>,
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export default function ProblemInfo({
  problem,
}: {
  problem: ProblemType | null;
}) {
  return (
    <div className="flex flex-col w-1/3 p-4 border border-zinc-700 bg-zinc-800 rounded-md h-[calc(100vh-4rem)] overflow-y-auto">
      {problem && (
        <div className="flex flex-col gap-8">
          <h2 className="text-2xl font-semibold">{problem.name}</h2>
          <div className="text-lg text-zinc-300 whitespace-pre-wrap">
            {formatText(problem.summary)}
          </div>
          <div className="whitespace-pre-wrap flex flex-col gap-2">
            <h1 className="text-xl font-bold mb-2">Example Outputs:</h1>
            {problem.exampleOutput.map((output, index) => (
              <div
                key={index}
                className="my-1 overflow-x-auto rounded-md bg-zinc-900 p-3 font-mono text-sm whitespace-pre-wrap text-zinc-100 font-source-code-pro"
              >
                {output}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
