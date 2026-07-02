import { NextResponse } from "next/server";
import { prisma } from "@/prisma/client";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ problemId: string }> }
) {
    try {
        const { problemId } = await params;
        const testCases = await prisma.testCase.findMany({
            where: { problemId: problemId }
        });

        if (!testCases) {
            return NextResponse.json({ error: "Test cases not found" }, { status: 404 });
        }

        return NextResponse.json(testCases);
    } catch (error) {
        console.error("Error fetching test cases:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}