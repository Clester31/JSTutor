import { ProblemType } from "@/lib/types";
import ChallengeBox from "./ChallengeBox"

export default function ChallengeDifficulty({ difficulty, problems }: {
    difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";
    problems: ProblemType[] | undefined;
}) {
    return (
        <div className={`flex flex-col w-3/4 justify-center items-center gap-8`}>
            <div className="grid grid-cols-3 gap-4">
                {problems?.map((problem) => (
                    <ChallengeBox
                        key={problem.id}
                        id={problem.id}
                        name={problem.name}
                        description={problem.description}
                        status="not-started"
                        difficulty={difficulty}
                    />
                ))}
            </div>
        </div>
    )
}