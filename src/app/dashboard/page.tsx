import Link from "next/link";
import { AppShell } from "@/components/buildos/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="space-y-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-normal">Dashboard</h1>
            <p className="mt-2 text-muted-foreground">
              Create a BuildOS project and review generated product, design, data, and frontend artifacts.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>No saved projects yet</CardTitle>
              <CardDescription>
                Supabase persistence is ready. In local mock mode, generated projects appear in the active workspace.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/projects/new">Create project</Link>
              </Button>
            </CardContent>
          </Card>
        </section>
        <aside className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pipeline</CardTitle>
              <CardDescription>Artifacts generated from one prompt.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {["PRD", "Features", "Stories", "Schema", "Flows", "Wireframes", "Design", "Screens", "Code", "ZIP"].map(
                (item) => (
                  <Badge key={item}>{item}</Badge>
                )
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Integration status</CardTitle>
              <CardDescription>OpenAI and Supabase use environment variables when provided.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>Missing OpenAI key: mock AI responses are used.</p>
              <p>Missing Supabase keys: auth pages show local-mode messaging.</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
