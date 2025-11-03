import type { Channel } from "@prisma/client"

interface MessagePayload {
  content: string
  to: string
  from?: string
  attachments?: string[]
}

interface SendResult {
  success: boolean
  externalId?: string
  error?: string
}

abstract class ChannelAdapter {
  abstract send(payload: MessagePayload): Promise<SendResult>
  abstract validateCredentials(): Promise<boolean>
}

class SMSAdapter extends ChannelAdapter {
  async send(payload: MessagePayload): Promise<SendResult> {
    try {
      const response = await fetch("/api/channels/sms/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      return { success: response.ok, externalId: data.id, error: data.error }
    } catch (error) {
      return { success: false, error: String(error) }
    }
  }

  async validateCredentials(): Promise<boolean> {
    return !!process.env.TWILIO_ACCOUNT_SID
  }
}

class WhatsAppAdapter extends ChannelAdapter {
  async send(payload: MessagePayload): Promise<SendResult> {
    try {
      const response = await fetch("/api/channels/whatsapp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      return { success: response.ok, externalId: data.id, error: data.error }
    } catch (error) {
      return { success: false, error: String(error) }
    }
  }

  async validateCredentials(): Promise<boolean> {
    return !!process.env.TWILIO_ACCOUNT_SID
  }
}

export const createChannelAdapter = (channel: Channel): ChannelAdapter => {
  switch (channel) {
    case "SMS":
      return new SMSAdapter()
    case "WHATSAPP":
      return new WhatsAppAdapter()
    default:
      throw new Error(`Channel ${channel} not implemented`)
  }
}
