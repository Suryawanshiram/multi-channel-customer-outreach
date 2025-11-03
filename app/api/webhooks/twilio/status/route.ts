import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const params = new URLSearchParams(body)

    const externalMessageId = params.get("MessageSid") || ""
    const status = params.get("MessageStatus") || ""
    const errorCode = params.get("ErrorCode")

    const statusMap: Record<string, string> = {
      queued: "PENDING",
      sending: "PENDING",
      sent: "SENT",
      delivered: "DELIVERED",
      undelivered: "FAILED",
      failed: "FAILED",
      received: "DELIVERED",
      read: "READ",
    }

    const mappedStatus = statusMap[status] || "PENDING"

    const allMessages = await prisma.message.findMany({})
    const message = allMessages.find((m: any) => m.externalId === externalMessageId)

    if (!message) {
      console.log("Message not found for external ID:", externalMessageId)
      return NextResponse.json({ success: true })
    }

    await prisma.message.update(
      { id: message.id },
      {
        status: mappedStatus,
        metadata: {
          ...(message.metadata as any),
          errorCode,
          lastStatusUpdate: new Date().toISOString(),
        },
      },
    )

    return NextResponse.json({
      success: true,
      messageId: message.id,
    })
  } catch (error) {
    console.error("Error processing status webhook:", error)
    return NextResponse.json({ error: "Failed to process webhook" }, { status: 500 })
  }
}
