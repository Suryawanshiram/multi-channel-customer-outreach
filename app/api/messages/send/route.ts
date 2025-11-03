import { NextRequest, NextResponse } from "next/server";
import { sendSMS, sendWhatsApp } from "@/lib/twilio";
import { mockDb } from "@/lib/mock-db";
import { getCurrentUser } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { threadId, content, channel } = await request.json();

    if (!threadId || !content) {
      return NextResponse.json(
        { error: "threadId and content are required" },
        { status: 400 }
      );
    }

    // Find thread
    const thread = (await mockDb.thread.findMany({})).find(
      (t: any) => t.id === threadId
    );
    if (!thread)
      return NextResponse.json({ error: "Thread not found" }, { status: 404 });

    // Find contact
    const contact = (await mockDb.contact.findMany({})).find(
      (c: any) => c.id === thread.contactId
    );
    if (!contact)
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });

    // Create pending message record
    const message = await mockDb.message.create({
      data: {
        threadId,
        teamId: thread.teamId,
        senderId: user.id,
        content,
        channel: channel || thread.channel,
        status: "PENDING",
        attachments: [],
      },
    });

    let externalId: string | null = null;

    try {
      const phoneNumber = contact.phone;
      if (!phoneNumber) throw new Error("Contact phone number not found");

      // Send via Twilio
      const result =
        channel === "WHATSAPP" || thread.channel === "WHATSAPP"
          ? await sendWhatsApp(phoneNumber, content)
          : await sendSMS(phoneNumber, content);

      externalId = result.messageId;

      await mockDb.message.update(
        { id: message.id },
        { externalId, status: "SENT" }
      );

      await mockDb.thread.update({ id: threadId }, { updatedAt: new Date() });

      return NextResponse.json(
        {
          success: true,
          message: {
            id: message.id,
            externalId,
            status: "SENT",
          },
        },
        { status: 201 }
      );
    } catch (error: any) {
      await mockDb.message.update({ id: message.id }, { status: "FAILED" });
      console.error("Error sending message:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send message" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error in send message API:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
