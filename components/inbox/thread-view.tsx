"use client"

import { useEffect, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Phone, Video, MoreVertical } from "lucide-react"
import { MessageItem } from "@/components/inbox/message-item"
import { MessageComposer } from "@/components/inbox/message-composer"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Message {
  id: string
  content: string
  senderId: string
  senderName: string
  senderAvatar?: string
  channel: string
  status: "PENDING" | "SENT" | "DELIVERED" | "READ" | "FAILED"
  createdAt: Date
  isOwn: boolean
}

interface ThreadViewProps {
  threadId?: string
  contactName?: string
  channel?: string
  onThreadUpdate?: () => void
}

export function ThreadView({
  threadId,
  contactName = "Select a conversation",
  channel = "SMS",
  onThreadUpdate,
}: ThreadViewProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!threadId) {
      setMessages([])
      setLoading(false)
      return
    }

    const fetchMessages = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/threads/${threadId}`)
        if (!response.ok) throw new Error("Failed to fetch messages")

        const thread = await response.json()
        setMessages(thread.messages || [])
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load messages")
        setMessages([])
      } finally {
        setLoading(false)
      }
    }

    fetchMessages()

    const interval = setInterval(fetchMessages, 2000)
    return () => clearInterval(interval)
  }, [threadId])

  const handleMessageSent = () => {
    // Refresh messages
    if (threadId) {
      fetch(`/api/threads/${threadId}`)
        .then((res) => res.json())
        .then((thread) => setMessages(thread.messages || []))
    }
    onThreadUpdate?.()
  }

  if (!threadId) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <p>Select a conversation to start messaging</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="px-4 md:px-6 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback>{contactName?.charAt(0)?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-foreground">{contactName}</h2>
            <p className="text-sm text-muted-foreground">{channel}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Phone className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Video className="h-5 w-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View Contact</DropdownMenuItem>
              <DropdownMenuItem>Archive Thread</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Delete Thread</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4 md:p-6">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex gap-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-12 w-48 rounded-lg" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center text-destructive">{error}</div>
        ) : messages.length === 0 ? (
          <div className="text-center text-muted-foreground">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <MessageItem
                key={message.id}
                id={message.id}
                senderName={message.senderName}
                senderAvatar={message.senderAvatar}
                content={message.content}
                timestamp={new Date(message.createdAt)}
                status={message.status}
                isOwn={message.isOwn}
                channel={message.channel}
              />
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Message Composer */}
      {threadId && (
        <MessageComposer
          threadId={threadId}
          channel={(channel as any) || "SMS"}
          onMessageSent={handleMessageSent}
          disabled={loading}
        />
      )}
    </div>
  )
}
