import type { Difficulty } from "@/app/generated/prisma/enums";

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export interface ProblemType {
  id: string;
  name: string;
  description: string;
  summary: string;
  exampleOutput: string[];
  difficulty: Difficulty;
  starterCode: string;
  functionName: string;
  testCases: TestCaseType[];
}

export interface TestCaseType {
  id: string;
  problemId: string;
  input: JsonValue;
  expected: JsonValue;
  isHidden: boolean;
  order: number;
}