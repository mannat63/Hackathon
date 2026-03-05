import { Layers } from "lucide-react";
import { OnboardingForm } from "@/components/onboarding-form";

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <div className="mb-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Layers className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground font-mono">
              WorkforceIQ
            </span>
          </div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground">
            Complete Your Workforce Profile
          </h1>
          <p className="text-muted-foreground">
            Help us understand your background so we can deliver personalized
            career intelligence, risk assessments, and reskilling recommendations.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <OnboardingForm />
        </div>
      </div>
    </main>
  );
}
