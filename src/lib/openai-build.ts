import OpenAI from "openai";
import { z } from "zod";
import { buildMockArtifacts } from "@/lib/mock-build";
import type { BuildArtifacts } from "@/types/buildos";

const fileSchema = z.object({
  path: z.string(),
  language: z.string(),
  content: z.string()
});

const artifactsSchema = z.object({
  requirements: z.array(z.string()),
  features: z.array(z.string()),
  userStories: z.array(z.string()),
  databaseSchema: z.string(),
  userFlows: z.array(z.string()),
  wireframes: z.array(z.string()),
  designSystem: z.string(),
  screenSpecs: z.array(z.string()),
  frontendCode: z.array(fileSchema)
});

export async function generateBuildArtifacts(prompt: string): Promise<BuildArtifacts> {
  if (!process.env.OPENAI_API_KEY) {
    return buildMockArtifacts(prompt);
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "You are BuildOS. Return only valid JSON with keys: requirements, features, userStories, databaseSchema, userFlows, wireframes, designSystem, screenSpecs, frontendCode. frontendCode is an array of {path, language, content}. Generate concise MVP-ready artifacts."
      },
      {
        role: "user",
        content: `Generate a complete MVP build package for this app or website idea:\n\n${prompt}`
      }
    ]
  });

  const content = response.choices[0]?.message.content;
  if (!content) {
    return buildMockArtifacts(prompt);
  }

  try {
    const parsed = artifactsSchema.safeParse(JSON.parse(content));
    return parsed.success ? parsed.data : buildMockArtifacts(prompt);
  } catch {
    return buildMockArtifacts(prompt);
  }
}
