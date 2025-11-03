"use client"

import { Clock, CheckCircle, AlertCircle } from "lucide-react"

interface TimelineMessage {
  id: string
  content: string
  channel: string
  status: "PENDING" | "SENT" | "DELIVERED" | "READ" | "FAILED"
  senderName: string
  createdAt: Date
}

interface MessageTimelineProps {
  messages: TimelineMessage[]
}

const statusConfig = {
  PENDING: { icon: Clock, color: "text-amber-500", label: "Pending" },
  SENT: { icon: CheckCircle, color: "text-blue-500", label: "Sent" },
  DELIVERED: { icon: CheckCircle, color: "text-green-500", label: "Delivered" },
  READ: { icon: CheckCircle, color: "text-green-600", label: "Read" },
  FAILED: { icon: AlertCircle, color: "text-red-500", label: "Failed" },
}

export function MessageTimeline({ messages }: MessageTimelineProps) {
  const formatDate = (date: Date) => {
    const d = new Date(date)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (d.toDateString() === today.toDateString()) {
      return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    } else if (d.toDateString() === yesterday.toDateString()) {
      return "Yesterday"
    } else {
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    }
  }

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-transparent"></div>

      {/* Messages */}
      <div className="space-y-6 pl-16">
        {messages.map((message) => {
          const StatusIcon = statusConfig[message.status].icon
          const statusColor = statusConfig[message.status].color

          return (
            <div key={message.id} className="relative">
              {/* Status icon */}
              <div className="absolute -left-12 top-1 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-card border-2 border-primary flex items-center justify-center">
                  <StatusIcon className={`w-4 h-4 ${statusColor}`} />
                </div>
              </div>

              {/* Message card */}
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p className="font-semibold text-foreground">{message.senderName}</p>
                    <p className="text-xs text-muted-foreground">{message.channel}</p>
                  </div>
                  <span className={`text-xs font-medium ${statusColor}`}>{statusConfig[message.status].label}</span>
                </div>

                <p className="text-sm text-foreground mb-3 break-words">{message.content}</p>

                <p className="text-xs text-muted-foreground">{formatDate(message.createdAt)}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
