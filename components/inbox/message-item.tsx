"use client"

import { formatDistanceToNow } from "date-fns"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, CheckCheck, Clock, AlertCircle } from "lucide-react"

interface MessageItemProps {
  id: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: Date
  status: "PENDING" | "SENT" | "DELIVERED" | "READ" | "FAILED"
  isOwn: boolean
  channel: string
}

export function MessageItem({
  id,
  senderName,
  senderAvatar,
  content,
  timestamp,
  status,
  isOwn,
  channel,
}: MessageItemProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const statusConfig = {
    PENDING: {
      icon: Clock,
      color: "text-gray-400",
      label: "Sending...",
    },
    SENT: {
      icon: Check,
      color: "text-gray-400",
      label: "Sent",
    },
    DELIVERED: {
      icon: CheckCheck,
      color: "text-blue-400",
      label: "Delivered",
    },
    READ: {
      icon: CheckCheck,
      color: "text-blue-600",
      label: "Read",
    },
    FAILED: {
      icon: AlertCircle,
      color: "text-red-400",
      label: "Failed",
    },
  }

  const statusInfo = statusConfig[status]
  const StatusIcon = statusInfo.icon

  return (
    <div className={`flex gap-3 mb-4 ${isOwn ? "justify-end" : "justify-start"}`}>
      {!isOwn && (
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarImage src={senderAvatar || "/placeholder.svg"} />
          <AvatarFallback>{getInitials(senderName)}</AvatarFallback>
        </Avatar>
      )}

      <div className={`max-w-xs flex flex-col ${isOwn ? "items-end" : "items-start"}`}>
        {!isOwn && <p className="text-xs font-medium text-muted-foreground mb-1">{senderName}</p>}

        <div
          className={`rounded-lg px-3 py-2 ${
            isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}
        >
          <p className="text-sm whitespace-pre-wrap break-words">{content}</p>
        </div>

        <div className="flex items-center gap-1 mt-1">
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(timestamp), { addSuffix: true })}
          </span>

          {isOwn && (
            <div className="flex items-center gap-1" title={statusInfo.label}>
              <StatusIcon className={`h-3 w-3 ${statusInfo.color}`} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
