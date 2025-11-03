"use client"

import { useState } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Video, MoreVertical, Send, Lock, Paperclip } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface Message {
  id: string
  sender: string
  content: string
  timestamp: Date
  isOwn: boolean
  status: "sent" | "delivered" | "read"
  avatar?: string
}

interface MessageViewProps {
  contactName: string
  messages: Message[]
  onSendMessage: (content: string) => Promise<void>
}

export function MessageView({ contactName, messages, onSendMessage }: MessageViewProps) {
  const [content, setContent] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!content.trim()) return
    setIsLoading(true)
    try {
      await onSendMessage(content)
      setContent("")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="px-4 md:px-6 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback>{contactName[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-foreground">{contactName}</h2>
            <p className="text-sm text-muted-foreground">Active now</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Phone size={20} />
          </Button>
          <Button variant="ghost" size="icon">
            <Video size={20} />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVertical size={20} />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-3 ${message.isOwn ? "justify-end" : "justify-start"}`}>
            {!message.isOwn && (
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarFallback>{contactName[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>
            )}

            <div
              className={`max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2 ${
                message.isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              <p className="break-words">{message.content}</p>
              <p
                className={`text-xs mt-1 ${message.isOwn ? "text-primary-foreground/70" : "text-muted-foreground/70"}`}
              >
                {formatDistanceToNow(message.timestamp, { addSuffix: true })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Compose */}
      <div className="p-4 md:p-6 border-t border-border">
        <div className="flex gap-3">
          <Button variant="ghost" size="icon" className="flex-shrink-0">
            <Paperclip size={20} />
          </Button>

          <div className="flex-1 flex gap-2">
            <Textarea
              placeholder="Type a message..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.ctrlKey) handleSend()
              }}
              className="resize-none min-h-10"
            />
            <Button onClick={handleSend} disabled={!content.trim() || isLoading} className="flex-shrink-0">
              <Send size={20} />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          <Lock size={14} />
          <span>End-to-end encrypted</span>
        </div>
      </div>
    </div>
  )
}
