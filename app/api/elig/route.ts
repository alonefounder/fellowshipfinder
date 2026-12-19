import { NextResponse } from "next/server";
import { match } from "@/lib/match";

export async function POST(req: Request) {
  const { stage, subject, rankTop1Percent } = await req.json();
  return NextResponse.json({ matches: match({ stage: String(stage ?? ""), subject: String(subject ?? ""), rankTop1Percent: !!rankTop1Percent }) });
}
