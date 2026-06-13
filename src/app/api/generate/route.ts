import { NextResponse } from "next/server";
import { z } from "zod";
import { generateBuildArtifacts } from "@/lib/openai-build";

const requestSchema = z.object({
  prompt: z.string().min(10, "Describe the app or website in at least 10 characters.")
});

export async function POST(request: Request) {
  const json = await request.json();
  const parsed = requestSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid prompt." }, { status: 400 });
  }

  try {
    const artifacts = await generateBuildArtifacts(parsed.data.prompt);
    return NextResponse.json({ artifacts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
