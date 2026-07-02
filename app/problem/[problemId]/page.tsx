"use client"

import { use, useEffect, useState } from "react";
import ProblemCompiler from "@/components/problems/ProblemCompiler";
import ProblemInfo from "@/components/problems/ProblemInfo";
import ProblemTestCases from "@/components/problems/ProblemTestCases";
import { getSingleProblem } from "@/lib/actions";
import { ProblemType } from "@/lib/types";

export default function Problem(props: PageProps<"/problem/[problemId]">) {
  const [problem, setProblem] = useState<ProblemType | null>(null);

  const { problemId } = use(props.params);
  useEffect(() => {
    async function getProblemInfo(problemId: string) {
      const response = await getSingleProblem(problemId);
      setProblem(response);
      console.log(response);
    }
    getProblemInfo(problemId);
  }, [problemId]);

  return (
    <div className="flex flex-row p-4">
      {/* <h1>Problem ID: {problemId}</h1> */}
        <ProblemInfo problem={problem} />
        <div>
            <ProblemCompiler />
            <ProblemTestCases />
        </div>
    </div>
  );
}
