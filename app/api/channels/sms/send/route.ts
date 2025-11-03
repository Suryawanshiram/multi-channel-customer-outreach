import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { db } from "@/lib/db"

const sendSMSSchema = z.object({
  content: z.string().min(1),
  to: z.string().min(10),
  from: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { content, to, from } = sendSMSSchema.parse(body)

    // Validate Twilio credentials
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    const fromNumber = from || process.env.TWILIO_PHONE_NUMBER

    if (!accountSid || !authToken || !fromNumber) {
      return NextResponse.json({ error: "Twilio credentials not configured" }, { status: 500 })
    }

    // Call Twilio API
    const auth = Buffer.from(`${accountSid}:${authToken}`).toString("base64")
    const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        From: fromNumber,
        To: to,
        Body: content,
      }).toString(),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: data.message }, { status: response.status })
    }

    // Store message in database
    await db.message.create({
      data: {
        content,
        channel: "SMS",
        externalId: data.sid,
        status: "SENT",
        senderId: "temp-user", // Replace with actual user ID
        threadId: "temp-thread", // Replace with actual thread ID
        teamId: "temp-team", // Replace with actual team ID
      },
    })

    return NextResponse.json({ id: data.sid, success: true })
  } catch (error) {
    console.error("SMS send error:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
