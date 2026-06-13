import type { ReactNode } from "react";
import Link from "next/link";
import { Boxes, LogIn, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Boxes className="h-5 w-5 text-primary" />
            BuildOS
          </Link>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/projects/new">
                <Plus className="mr-2 h-4 w-4" />
                New project
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/auth/sign-in">
                <LogIn className="mr-2 h-4 w-4" />
                Sign in
              </Link>
            </Button>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-8">{children}</div>
    </main>
  );
}
