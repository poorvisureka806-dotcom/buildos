"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
  const [message, setMessage] = useState("");

  async function signUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const supabase = createClient();

    if (!supabase) {
      setMessage("Supabase keys are missing. Continue locally while the rest of BuildOS runs.");
      return;
    }

    const { error } = await supabase.auth.signUp({ email, password });
    setMessage(error ? error.message : "Account created. Check email confirmation settings in Supabase.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-6 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create BuildOS account</CardTitle>
          <CardDescription>Supabase Auth stores users when environment keys are configured.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={signUp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
            {message ? <p className="rounded-md border bg-background p-3 text-sm">{message}</p> : null}
            <Button type="submit" className="w-full">
              Create account
            </Button>
            <div className="flex justify-between text-sm text-muted-foreground">
              <Link href="/auth/sign-in">Sign in</Link>
              <Link href="/dashboard">Continue locally</Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
