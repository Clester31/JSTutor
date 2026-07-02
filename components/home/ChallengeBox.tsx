import { difficultyStyles } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function ChallengeBox({
  id,
  name,
  description,
  status,
  difficulty,
}: {
  id: string;
  name: string;
  description: string;
  status: "complete" | "in-progress" | "incorrect" | "not-started";
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";
}) {
  const router = useRouter();

  return (
    <div
      className={`challenge-box p-4 flex flex-col justify-center rounded-md ${difficultyStyles[difficulty]}`}
      onClick={() => router.push(`/problem/${id}`)}
    >
      <div className="flex flex-col gap-2">
        <div className="flex flex-row items-center gap-2">
          <h1 className="font-semibold text-xl">{name}</h1>
          {status === "complete" && (
            <i className="fa-solid fa-check text-emerald-300"></i>
          )}
          {status === "in-progress" && (
            <i className="fa-regular fa-clock text-amber-300"></i>
          )}
          {status === "incorrect" && (
            <i className="fa-solid fa-x text-red-400"></i>
          )}
          {status === "not-started" && (
            <i className="fa-solid fa-circle text-zinc-500"></i>
          )}
        </div>
        <p className="text-zinc-300">{description}</p>
      </div>
    </div>
  );
}
