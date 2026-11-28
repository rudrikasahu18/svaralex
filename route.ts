import { NextResponse } from "next/server";
import { analyzeVoiceGrievance } from "@/lib/legalParser";

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ status: "DISPATCHED", grievance: analyzeVoiceGrievance(body?.transcript) });
}