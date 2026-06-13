import { AppShell } from "@/components/buildos/app-shell";
import { PromptIntake } from "@/components/buildos/prompt-intake";

export default function NewProjectPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold tracking-normal">New BuildOS project</h1>
        <p className="mt-2 text-muted-foreground">
          Enter a prompt and BuildOS will generate the full MVP artifact set.
        </p>
      </div>
      <PromptIntake />
    </AppShell>
  );
}
