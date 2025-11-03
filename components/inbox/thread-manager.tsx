"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { ThreadStatus } from "@prisma/client"

interface Message {
  id: string
  content: string
  senderId: string
  senderName: string
  createdAt: Date
  status: string
}

interface Thread {
  id: string
  contactId: string
  contactName: string
  channel: string
  subject?: string
  status: ThreadStatus
  messages: Message[]
  assignedTo?: string
  updatedAt: Date
}

interface ThreadManagerProps {
  threads?: Thread[]
  selectedThreadId?: string
  onSelectThread?: (threadId: string) => void
  onUpdateThreadStatus?: (threadId: string, status: ThreadStatus) => void
  onAssignThread?: (threadId: string, userId: string) => void
}

export function ThreadManager({
  threads = [],
  selectedThreadId,
  onSelectThread,
  onUpdateThreadStatus,
  onAssignThread,
}: ThreadManagerProps) {
  const [filteredThreads, setFilteredThreads] = useState<Thread[]>(threads)

  const getThreadsByStatus = (status: ThreadStatus) => {
    return threads.filter((t) => t.status === status)
  }

  const statusColorMap: Record<ThreadStatus, string> = {
    ACTIVE: "bg-blue-100 text-blue-800",
    CLOSED: "bg-gray-100 text-gray-800",
    ARCHIVED: "bg-gray-100 text-gray-700",
    PENDING: "bg-yellow-100 text-yellow-800",
  }

  const getChannelIcon = (channel: string) => {
    const icons: Record<string, string> = {
      SMS: "📱",
      WHATSAPP: "💬",
      EMAIL: "📧",
      TWITTER: "𝕏",
      FACEBOOK_MESSENGER: "👤",
    }
    return icons[channel] || "💬"
  }

  return (
    <div className="flex flex-col h-full">
      {/* Tabs for different thread statuses */}
      <Tabs defaultValue="ACTIVE" className="flex flex-col flex-1">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="ACTIVE">Active ({getThreadsByStatus("ACTIVE").length})</TabsTrigger>
          <TabsTrigger value="PENDING">Pending ({getThreadsByStatus("PENDING").length})</TabsTrigger>
          <TabsTrigger value="CLOSED">Closed ({getThreadsByStatus("CLOSED").length})</TabsTrigger>
          <TabsTrigger value="ARCHIVED">Archived ({getThreadsByStatus("ARCHIVED").length})</TabsTrigger>
        </TabsList>

        {/* Active Threads */}
        <TabsContent value="ACTIVE" className="flex-1 flex flex-col">
          <ThreadList
            threads={getThreadsByStatus("ACTIVE")}
            selectedId={selectedThreadId}
            onSelect={onSelectThread}
            onStatusChange={onUpdateThreadStatus}
            onAssign={onAssignThread}
            getChannelIcon={getChannelIcon}
            statusColorMap={statusColorMap}
          />
        </TabsContent>

        {/* Pending Threads */}
        <TabsContent value="PENDING" className="flex-1 flex flex-col">
          <ThreadList
            threads={getThreadsByStatus("PENDING")}
            selectedId={selectedThreadId}
            onSelect={onSelectThread}
            onStatusChange={onUpdateThreadStatus}
            onAssign={onAssignThread}
            getChannelIcon={getChannelIcon}
            statusColorMap={statusColorMap}
          />
        </TabsContent>

        {/* Closed Threads */}
        <TabsContent value="CLOSED" className="flex-1 flex flex-col">
          <ThreadList
            threads={getThreadsByStatus("CLOSED")}
            selectedId={selectedThreadId}
            onSelect={onSelectThread}
            onStatusChange={onUpdateThreadStatus}
            onAssign={onAssignThread}
            getChannelIcon={getChannelIcon}
            statusColorMap={statusColorMap}
          />
        </TabsContent>

        {/* Archived Threads */}
        <TabsContent value="ARCHIVED" className="flex-1 flex flex-col">
          <ThreadList
            threads={getThreadsByStatus("ARCHIVED")}
            selectedId={selectedThreadId}
            onSelect={onSelectThread}
            onStatusChange={onUpdateThreadStatus}
            onAssign={onAssignThread}
            getChannelIcon={getChannelIcon}
            statusColorMap={statusColorMap}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ThreadList({
  threads,
  selectedId,
  onSelect,
  onStatusChange,
  onAssign,
  getChannelIcon,
  statusColorMap,
}: {
  threads: Thread[]
  selectedId?: string
  onSelect?: (id: string) => void
  onStatusChange?: (id: string, status: ThreadStatus) => void
  onAssign?: (id: string, userId: string) => void
  getChannelIcon: (channel: string) => string
  statusColorMap: Record<ThreadStatus, string>
}) {
  return (
    <ScrollArea className="flex-1">
      {threads.length === 0 ? (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <p>No threads in this status</p>
        </div>
      ) : (
        <div className="space-y-2 p-2">
          {threads.map((thread) => (
            <div
              key={thread.id}
              onClick={() => onSelect?.(thread.id)}
              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedId === thread.id ? "bg-primary/10 border-primary" : "border-border hover:bg-muted/50"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-lg">{getChannelIcon(thread.channel)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{thread.contactName}</p>
                    {thread.subject && <p className="text-sm text-muted-foreground truncate">{thread.subject}</p>}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className={statusColorMap[thread.status]}>
                  {thread.status}
                </Badge>
                <span className="text-xs text-muted-foreground">{thread.messages.length} messages</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </ScrollArea>
  )
}
