import { NextResponse } from "next/server";
import { prisma } from "@/prisma/client";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ problemId: string }> }
) {
    try {
        const { problemId } = await params;
        const problem = await prisma.problem.findUnique({
            where: { id: problemId }
        });

        if (!problem) {
            return NextResponse.json({ error: "Problem not found" }, { status: 404 });
        }

        return NextResponse.json(problem);
    } catch (error) {
        console.error("Error fetching problem:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}