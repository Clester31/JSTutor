"use client"

import { useEffect, useState } from "react";
import ChallengeDifficulty from "./ChallengeDifficulty";
import { ProblemType } from "@/lib/types";
import { getAllProblems } from "@/lib/actions";

export default function Challenges() {
    const [problems, setProblems] = useState<ProblemType[] | null>(null);

    useEffect(() => {
        async function fetchProblems() {
            console.log("Fetching problems...");
            const allProblems = await getAllProblems();
            setProblems(allProblems);
            console.log(problems)
        }
        fetchProblems();
    }, [])

    return (
        <div className="flex flex-col justify-center items-center">
            <ChallengeDifficulty difficulty="BEGINNER" problems={problems?.filter(p => p.difficulty === 'BEGINNER')} />
            <ChallengeDifficulty difficulty="INTERMEDIATE" problems={problems?.filter(p => p.difficulty === 'INTERMEDIATE')} />
            <ChallengeDifficulty difficulty="ADVANCED" problems={problems?.filter(p => p.difficulty === 'ADVANCED')} />
            <ChallengeDifficulty difficulty="EXPERT" problems={problems?.filter(p => p.difficulty === 'EXPERT')} />
        </div>
        
    )
}