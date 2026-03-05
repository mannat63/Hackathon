import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db("workforceiq");
    const collection = db.collection("users");

    const user = await collection.findOne({ clerk_id: userId });

    return NextResponse.json({
      onboarded: user?.onboarding_completed === true,
    });
  } catch (error) {
    console.error("Error checking onboarding:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
