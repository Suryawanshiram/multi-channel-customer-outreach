import { type NextRequest, NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const threads = await mockDb.thread.findMany({
      where: {
        teamId: user.teamId || "team-1",
      },
    });

    const { searchParams } = new URL(request.url);
    const contactId = searchParams.get("contactId");

    let filtered = threads;
    if (contactId) {
      filtered = filtered.filter((t: any) => t.contactId === contactId);
    }

    return NextResponse.json(filtered);
  } catch (error) {
    console.error("Error fetching threads:", error);
    return NextResponse.json(
      { error: "Failed to fetch threads" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { contactId, teamId, channel, subject } = await request.json();

    const existingThread = await mockDb.thread.findUnique({
      contactId_channel: {
        contactId,
        channel,
      },
    });

    if (existingThread) {
      return NextResponse.json(existingThread);
    }

    const thread = await mockDb.thread.create({
      data: {
        contactId,
        teamId: teamId || user.teamId || "team-1",
        channel,
        subject,
        status: "ACTIVE",
      },
    });

    return NextResponse.json(thread, { status: 201 });
  } catch (error) {
    console.error("Error creating thread:", error);
    return NextResponse.json(
      { error: "Failed to create thread" },
      { status: 500 }
    );
  }
}
