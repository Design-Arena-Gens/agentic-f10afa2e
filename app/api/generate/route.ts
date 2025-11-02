import { NextResponse } from "next/server";
import { z } from "zod";

import { createJob } from "@/lib/soraStore";

const payloadSchema = z.object({
  script: z.string().min(120, "Script must be at least 120 characters for long-form generation."),
  targetLengthMinutes: z.number().min(1).max(45),
  pacing: z.enum(["dynamic", "steady", "documentary"]),
  tone: z.enum(["cinematic", "documentary", "playful"]),
  voice: z.enum(["warm", "authoritative", "conversational"])
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  if (!json) {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = payloadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const job = createJob(parsed.data);
  return NextResponse.json({ job }, { status: 201 });
}
