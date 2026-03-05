import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import clientPromise from "@/lib/mongodb";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardContent } from "@/components/dashboard-content";
import { DashboardMobileHeader } from "@/components/dashboard-mobile-header";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  // Check if user has completed onboarding
  const client = await clientPromise;
  const db = client.db("workforceiq");
  const user = await db.collection("users").findOne({ clerk_id: userId });

  if (!user?.onboarding_completed) {
    redirect("/onboarding");
  }

  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden lg:block">
        <DashboardSidebar />
      </div>
      <div className="flex flex-1 flex-col">
        <DashboardMobileHeader />
        <main className="flex-1 px-6 py-8 lg:px-10">
          <DashboardContent />
        </main>
      </div>
    </div>
  );
}
