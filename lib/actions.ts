import { ProblemType } from "./types";

export async function getAllProblems() {
    const response = await fetch("/api/problems", {
        method: "GET",
    });

    if(!response.ok) {
        throw new Error("Failed to fetch all problems");
    }

    const data = await response.json();
    return data as ProblemType[];
}

export async function getSingleProblem(problemId: string) {
    const response = await fetch(`/api/problems/${problemId}`, {
        method: "GET"
    })

    if(!response.ok) {
        throw new Error("Failed to fetch problem");
    }

    const data = await response.json();
    return data as ProblemType;
}