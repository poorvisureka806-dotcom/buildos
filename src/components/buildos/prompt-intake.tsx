"use client";

import { useMutation } from "@tanstack/react-query";
import { Wand2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArtifactWorkspace } from "@/components/buildos/artifact-workspace";
import { useProjectStore } from "@/stores/project-store";
import type { BuildArtifacts, BuildProject } from "@/types/buildos";

async function generate(prompt: string): Promise<BuildArtifacts> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt })
  });
  const json = await response.json();
  if (!response.ok) {
    throw new Error(json.error || "Generation failed.");
  }
  return json.artifacts;
}

export function PromptIntake() {
  const [prompt, setPrompt] = useState("");
  const [project, setProject] = useState<BuildProject | null>(null);
  const addProject = useProjectStore((state) => state.addProject);
  const mutation = useMutation({ mutationFn: generate });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const artifacts = await mutation.mutateAsync(prompt);
    const nextProject: BuildProject = {
      id: crypto.randomUUID(),
      name: prompt.split(/[,.]/)[0].slice(0, 56) || "Untitled BuildOS project",
      prompt,
      status: "completed",
      createdAt: new Date().toISOString(),
      artifacts
    };
    setProject(nextProject);
    addProject(nextProject);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Project prompt intake</CardTitle>
          <CardDescription>Type the app or website idea BuildOS should turn into artifacts.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="prompt">App or website idea</Label>
              <Textarea
                id="prompt"
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Example: A marketplace for local chefs to sell weekly meal plans with subscriptions, reviews, and delivery windows."
                required
              />
            </div>
            {mutation.error ? (
              <p className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                {mutation.error.message}
              </p>
            ) : null}
            <Button type="submit" disabled={mutation.isPending || prompt.trim().length < 10}>
              <Wand2 className="mr-2 h-4 w-4" />
              {mutation.isPending ? "Generating..." : "Generate BuildOS package"}
            </Button>
          </form>
        </CardContent>
      </Card>
      {project?.artifacts ? <ArtifactWorkspace artifacts={project.artifacts} projectName={project.name} /> : null}
    </div>
  );
}
