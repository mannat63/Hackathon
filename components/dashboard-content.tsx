"use client";

import useSWR from "swr";
import {
  Shield,
  TrendingUp,
  BookOpen,
  Briefcase,
  MapPin,
  Clock,
  Building2,
  Wrench,
  AlertCircle,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface UserProfile {
  clerk_id: string;
  name: string;
  email: string;
  job_title: string;
  city: string;
  years_of_experience: number | string;
  industry: string;
  work_description: string;
  tools_used: string;
  current_role_tasks: string;
  job_alerts_enabled: boolean;
  weekly_learning_email: boolean;
  skills_detected: string[];
  risk_score: number | null;
  recommended_roles: string[];
  reskilling_path: string[];
}

function ProfileCard({ profile }: { profile: UserProfile }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6" id="profile">
      <h2 className="mb-4 text-lg font-semibold text-card-foreground">
        Your Profile
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <Briefcase className="mt-0.5 h-4 w-4 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Job Title</p>
            <p className="text-sm font-medium text-card-foreground">
              {profile.job_title}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">City</p>
            <p className="text-sm font-medium text-card-foreground">
              {profile.city}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Experience</p>
            <p className="text-sm font-medium text-card-foreground">
              {profile.years_of_experience} years
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Building2 className="mt-0.5 h-4 w-4 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Industry</p>
            <p className="text-sm font-medium text-card-foreground">
              {profile.industry}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 sm:col-span-2">
          <Wrench className="mt-0.5 h-4 w-4 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Tools & Tech</p>
            <p className="text-sm font-medium text-card-foreground">
              {profile.tools_used}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RiskScoreCard() {
  return (
    <div className="rounded-xl border border-border bg-card p-6" id="risk">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-1/10">
          <Shield className="h-5 w-5 text-chart-1" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-card-foreground">
            AI Risk Score
          </h2>
          <p className="text-xs text-muted-foreground">
            Automation vulnerability assessment
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-border bg-muted/30 py-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <AlertCircle className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-muted-foreground">
            Analysis Pending
          </p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground/70">
            Your AI risk score will be calculated based on your role, industry,
            and the tools you use. Check back soon.
          </p>
        </div>
      </div>
    </div>
  );
}

function CareerPathsCard() {
  return (
    <div className="rounded-xl border border-border bg-card p-6" id="careers">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
          <TrendingUp className="h-5 w-5 text-accent" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-card-foreground">
            Recommended Career Paths
          </h2>
          <p className="text-xs text-muted-foreground">
            AI-matched roles based on your skills
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-border bg-muted/30 py-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <TrendingUp className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-muted-foreground">
            Recommendations Coming Soon
          </p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground/70">
            We are analyzing your profile to surface the best career
            transitions. Personalized role recommendations will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}

function ReskillingCard() {
  return (
    <div
      className="rounded-xl border border-border bg-card p-6"
      id="reskilling"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/10">
          <BookOpen className="h-5 w-5 text-chart-3" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-card-foreground">
            Reskilling Plan
          </h2>
          <p className="text-xs text-muted-foreground">
            Personalized learning pathway
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-border bg-muted/30 py-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <BookOpen className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-muted-foreground">
            Learning Plan In Progress
          </p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground/70">
            A tailored reskilling plan with courses, certifications, and
            milestones will be generated for your career goals.
          </p>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
      </div>
      <div className="rounded-xl border border-border bg-card p-6">
        <Skeleton className="mb-4 h-6 w-32" />
        <div className="grid gap-4 sm:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-start gap-3">
              <Skeleton className="h-4 w-4" />
              <div className="flex flex-col gap-1">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>
      {[...Array(3)].map((_, i) => (
        <Skeleton key={i} className="h-56 w-full rounded-xl" />
      ))}
    </div>
  );
}

export function DashboardContent() {
  const { data: profile, isLoading } = useSWR<UserProfile>(
    "/api/get-profile",
    fetcher
  );

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (!profile || "error" in profile) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Welcome to WorkforceIQ
          </h1>
          <p className="text-muted-foreground">
            Complete your onboarding to see your personalized dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back, {profile.name || "there"}
        </h1>
        <p className="text-muted-foreground">
          Here is your workforce intelligence overview for{" "}
          {profile.job_title} in {profile.industry}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-2 flex items-center gap-2">
            <Shield className="h-4 w-4 text-chart-1" />
            <p className="text-xs font-medium text-muted-foreground">
              Risk Score
            </p>
          </div>
          <p className="text-2xl font-bold text-card-foreground">--</p>
          <p className="text-xs text-muted-foreground">Pending analysis</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-accent" />
            <p className="text-xs font-medium text-muted-foreground">
              Career Matches
            </p>
          </div>
          <p className="text-2xl font-bold text-card-foreground">
            {profile.recommended_roles.length}
          </p>
          <p className="text-xs text-muted-foreground">Roles found</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-2 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-chart-3" />
            <p className="text-xs font-medium text-muted-foreground">
              Reskilling Steps
            </p>
          </div>
          <p className="text-2xl font-bold text-card-foreground">
            {profile.reskilling_path.length}
          </p>
          <p className="text-xs text-muted-foreground">Steps planned</p>
        </div>
      </div>

      <ProfileCard profile={profile} />
      <RiskScoreCard />
      <CareerPathsCard />
      <ReskillingCard />
    </div>
  );
}
