import { AppShell } from "@/components/buildos/app-shell";
import { PromptIntake } from "@/components/buildos/prompt-intake";

export default function ProjectPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold tracking-normal">Project workspace</h1>
        <p className="mt-2 text-muted-foreground">
          Regenerate or review a BuildOS package. Supabase-backed project loading can extend this route.
        </p>
      </div>
      <PromptIntake />
    </AppShell>
  );
}
