import { NextResponse } from "next/server";
import { prisma } from "@/prisma/client";

export async function GET() {
  try {
    const allProblems = await prisma.problem.findMany();
    return NextResponse.json(allProblems, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Could not fetch problems" },
      { status: 500 },
    );
  }
}
