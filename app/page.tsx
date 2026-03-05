import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Shield,
  TrendingUp,
  BookOpen,
  Layers,
} from "lucide-react";

export default async function HomePage() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="flex items-center justify-between px-6 py-4 lg:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Layers className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground font-mono">
            WorkforceIQ
          </span>
        </div>
        <nav className="flex items-center gap-4">
          <Link
            href="/sign-in"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </header>

      <section className="flex flex-col items-center px-6 pb-24 pt-20 text-center lg:pt-32">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-secondary-foreground">
          <Shield className="h-4 w-4 text-primary" />
          AI-Powered Workforce Intelligence
        </div>
        <h1 className="mb-6 max-w-3xl text-balance text-5xl font-bold tracking-tight text-foreground lg:text-6xl">
          Understand your career risk before it finds you
        </h1>
        <p className="mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          WorkforceIQ analyzes your skills, role, and industry to deliver a
          personalized AI risk score, recommended career paths, and actionable
          reskilling plans.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start Free Assessment
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-24 md:grid-cols-3">
        {[
          {
            icon: Shield,
            title: "AI Risk Score",
            description:
              "Get a real-time risk assessment of your current role based on automation trends and market data.",
          },
          {
            icon: TrendingUp,
            title: "Career Paths",
            description:
              "Discover high-demand roles that match your existing skills and experience level.",
          },
          {
            icon: BookOpen,
            title: "Reskilling Plans",
            description:
              "Receive a step-by-step learning plan tailored to help you transition into future-proof careers.",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <feature.icon className="h-5 w-5 text-primary" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-card-foreground">
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
