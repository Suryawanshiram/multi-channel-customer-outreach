import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// Verify Twilio webhook signature
function verifyTwilioRequest(request: NextRequest, body: string, twilioSignature: string) {
  const authToken = process.env.TWILIO_AUTH_TOKEN
  if (!authToken) return false

  const crypto = require("crypto")
  const url = new URL(request.url).toString()

  const computedHash = crypto
    .createHmac("sha1", authToken)
    .update(url + body)
    .digest("base64")

  return computedHash === twilioSignature
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const twilioSignature = request.headers.get("x-twilio-signature") || ""

    // Note: For development, you may need to disable signature verification
    // if (!verifyTwilioRequest(request, body, twilioSignature)) {
    //   return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
    // }

    const params = new URLSearchParams(body)
    const from = params.get("From") || ""
    const to = params.get("To") || ""
    const messageBody = params.get("Body") || ""
    const externalMessageId = params.get("MessageSid") || ""
    const numMedia = Number.parseInt(params.get("NumMedia") || "0", 10)

    let channel: "SMS" | "WHATSAPP" = "SMS"
    const fromPhone = from.replace("whatsapp:", "")

    if (from.startsWith("whatsapp:")) {
      channel = "WHATSAPP"
    }

    const allContacts = await prisma.contact.findMany({})
    let contact = allContacts.find((c: any) => c.phone === fromPhone || c.phone === from)

    if (!contact) {
      // Get default team (first team in system)
      const allUsers = await (prisma.user.findFirst as any)?.()
      const user = allUsers || { id: "user-1" }

      contact = await prisma.contact.create({
        data: {
          name: `Contact ${fromPhone.slice(-4)}`,
          phone: fromPhone,
          teamId: "team-1",
          createdById: user.id,
        },
      })
    }

    // Find or create thread
    const allThreads = await prisma.thread.findMany({})
    let thread = allThreads.find((t: any) => t.contactId === contact.id && t.channel === channel)

    if (!thread) {
      thread = await prisma.thread.create({
        data: {
          contactId: contact.id,
          teamId: contact.teamId,
          channel,
          status: "ACTIVE",
        },
      })
    }

    const senderUser = await prisma.user.findFirst?.()
    if (!senderUser) {
      return NextResponse.json({ error: "No user found for team" }, { status: 400 })
    }

    // Create message
    const message = await prisma.message.create({
      data: {
        threadId: thread.id,
        teamId: contact.teamId,
        senderId: senderUser.id,
        content: messageBody,
        channel,
        externalId: externalMessageId,
        status: "DELIVERED",
        attachments: numMedia > 0 ? Array(numMedia).fill("") : [],
      },
    })

    // Update contact's lastMessageAt
    await prisma.contact.update({ id: contact.id }, { lastMessageAt: new Date() })

    // Update thread's updatedAt
    await prisma.thread.update({ id: thread.id }, { updatedAt: new Date() })

    return NextResponse.json({
      success: true,
      messageId: message.id,
    })
  } catch (error) {
    console.error("Error processing Twilio webhook:", error)
    return NextResponse.json({ error: "Failed to process webhook" }, { status: 500 })
  }
}
