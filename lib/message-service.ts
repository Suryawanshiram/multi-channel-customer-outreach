import { prisma } from "@/lib/prisma"
import type { Channel, MessageStatus } from "@prisma/client"

export interface MessageWithDetails {
  id: string
  content: string
  senderId: string
  senderName: string
  senderAvatar?: string
  channel: Channel
  status: MessageStatus
  createdAt: Date
  isOwn: boolean
}

export async function getThreadMessages(threadId: string, limit = 50): Promise<MessageWithDetails[]> {
  const messages = await prisma.message.findMany({
    where: { threadId },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
    },
    orderBy: { createdAt: "asc" },
    take: limit,
  })

  const currentUser = await getCurrentUser()

  return messages.map((msg) => ({
    id: msg.id,
    content: msg.content,
    senderId: msg.senderId,
    senderName: msg.sender.name || "Unknown",
    senderAvatar: msg.sender.avatar,
    channel: msg.channel,
    status: msg.status,
    createdAt: msg.createdAt,
    isOwn: msg.senderId === currentUser?.id,
  }))
}

export async function getThreadDetails(threadId: string) {
  const thread = await prisma.thread.findUnique({
    where: { id: threadId },
    include: {
      contact: true,
      team: true,
    },
  })

  return thread
}

import { getCurrentUser } from "@/lib/auth"
