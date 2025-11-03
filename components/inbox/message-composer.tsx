"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Loader2, AlertCircle, Paperclip, SmilePlus } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface MessageComposerProps {
  threadId: string
  channel?: "SMS" | "WHATSAPP" | "EMAIL" | "TWITTER" | "FACEBOOK_MESSENGER"
  onMessageSent?: (messageId: string) => void
  disabled?: boolean
}

export function MessageComposer({ threadId, channel = "SMS", onMessageSent, disabled }: MessageComposerProps) {
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedChannel, setSelectedChannel] = useState(channel)

  const characterLimits: Record<string, number> = {
    SMS: 160,
    WHATSAPP: 4096,
    EMAIL: 5000,
    TWITTER: 280,
    FACEBOOK_MESSENGER: 4096,
  }

  const characterLimit = characterLimits[selectedChannel] || 4096
  const characterCount = content.length

  const handleSend = async () => {
    if (!content.trim()) {
      setError("Message cannot be empty")
      return
    }

    if (characterCount > characterLimit) {
      setError(`Message exceeds ${selectedChannel} character limit`)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/messages/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          threadId,
          content,
          channel: selectedChannel,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to send message")
      }

      const data = await response.json()
      setContent("")
      onMessageSent?.(data.message.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Send on Cmd/Ctrl + Enter
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      handleSend()
    }
  }

  return (
    <div className="flex flex-col gap-3 p-4 border-t border-border bg-card">
      {error && (
        <Alert variant="destructive" className="py-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Channel Selector */}
      <div className="flex items-center gap-2">
        <Select value={selectedChannel} onValueChange={setSelectedChannel} disabled={disabled}>
          <SelectTrigger className="w-32 h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="SMS">SMS</SelectItem>
            <SelectItem value="WHATSAPP">WhatsApp</SelectItem>
            <SelectItem value="EMAIL">Email</SelectItem>
            <SelectItem value="TWITTER">Twitter</SelectItem>
            <SelectItem value="FACEBOOK_MESSENGER">Messenger</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          {characterCount} / {characterLimit}
        </p>
      </div>

      {/* Composer Area */}
      <div className="flex gap-2">
        <div className="flex-1">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Type your message... (Cmd/Ctrl + Enter to send)`}
            className="resize-none"
            rows={3}
            disabled={loading || disabled}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Button onClick={handleSend} disabled={loading || !content.trim() || disabled} className="h-full">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" disabled={disabled}>
            <Paperclip className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" disabled={disabled}>
            <SmilePlus className="h-4 w-4" />
          </Button>
        </div>
        {selectedChannel === "SMS" && characterCount > 160 && (
          <span className="text-xs text-destructive font-medium">Exceeds SMS limit</span>
        )}
      </div>
    </div>
  )
}
