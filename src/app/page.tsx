import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">BuildOS MVP</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-normal text-foreground sm:text-6xl">
            Turn an app idea into a build-ready product workspace.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Generate requirements, features, user stories, schema, flows, wireframes, UI specs,
            frontend code, and a downloadable project ZIP from a single prompt.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Open dashboard
            </Link>
            <Link
              href="/auth/sign-in"
              className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-5 text-sm font-medium shadow-sm transition hover:bg-accent"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
