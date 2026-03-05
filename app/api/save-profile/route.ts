import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await currentUser();
    const body = await req.json();

    const {
      job_title,
      city,
      years_of_experience,
      industry,
      work_description,
      tools_used,
      current_role_tasks,
      job_alerts_enabled,
      weekly_learning_email,
    } = body;

    const client = await clientPromise;
    const db = client.db("workforceiq");
    const collection = db.collection("users");

    const existingUser = await collection.findOne({ clerk_id: userId });

    const userData = {
      clerk_id: userId,
      name: `${user?.firstName || ""} ${user?.lastName || ""}`.trim(),
      email: user?.emailAddresses[0]?.emailAddress || "",
      job_title,
      city,
      years_of_experience: Number(years_of_experience),
      industry,
      work_description,
      tools_used,
      current_role_tasks,
      job_alerts_enabled: Boolean(job_alerts_enabled),
      weekly_learning_email: Boolean(weekly_learning_email),
      skills_detected: [],
      risk_score: null,
      recommended_roles: [],
      reskilling_path: [],
      onboarding_completed: true,
      updated_at: new Date(),
    };

    if (existingUser) {
      await collection.updateOne({ clerk_id: userId }, { $set: userData });
    } else {
      await collection.insertOne({
        ...userData,
        created_at: new Date(),
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving profile:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
