"use client"

import { useState, useMemo } from "react"
import { Search, Filter, Clock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface Thread {
  id: string
  contactId: string
  channel: "SMS" | "WHATSAPP" | "EMAIL" | "TWITTER" | "FACEBOOK_MESSENGER"
  status: "ACTIVE" | "CLOSED" | "ARCHIVED" | "PENDING"
  assignedTo?: string
  updatedAt: Date
}

interface Contact {
  id: string
  name: string
  email?: string
  phone?: string
  lastMessageAt?: Date
}

interface ThreadListProps {
  threads: Thread[]
  contacts: Contact[]
  selectedId?: string
  onSelect?: (id: string) => void
}

const channelColors = {
  SMS: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  WHATSAPP: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  EMAIL: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  TWITTER: "bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300",
  FACEBOOK_MESSENGER: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300",
}

const statusColors = {
  ACTIVE: "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800",
  PENDING: "bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800",
  CLOSED: "bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800",
  ARCHIVED: "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800",
}

export function ThreadList({ threads, contacts, selectedId, onSelect }: ThreadListProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "pending">("all")

  const filtered = useMemo(() => {
    return threads.filter((thread) => {
      const contact = contacts.find((c) => c.id === thread.contactId)
      const contactName = contact?.name || "Unknown"
      const matchesSearch = contactName.toLowerCase().includes(search.toLowerCase())
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && thread.status === "ACTIVE") ||
        (statusFilter === "pending" && thread.status === "PENDING")
      return matchesSearch && matchesStatus
    })
  }, [threads, contacts, search, statusFilter])

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - new Date(date).getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return new Date(date).toLocaleDateString()
  }

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold mb-4 text-card-foreground">Conversations</h2>

        {/* Search */}
        <div className="flex gap-2 mb-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          <Button variant="outline" size="sm" className="h-9 w-9 p-0 bg-transparent">
            <Filter size={18} />
          </Button>
        </div>

        {/* Status Filter */}
        <div className="flex gap-2">
          <Button
            variant={statusFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("all")}
          >
            All
          </Button>
          <Button
            variant={statusFilter === "active" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("active")}
          >
            Active
          </Button>
          <Button
            variant={statusFilter === "pending" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("pending")}
          >
            Pending
          </Button>
        </div>
      </div>

      {/* Thread List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>No conversations found</p>
          </div>
        ) : (
          filtered.map((thread) => {
            const contact = contacts.find((c) => c.id === thread.contactId)
            return (
              <button
                key={thread.id}
                onClick={() => onSelect?.(thread.id)}
                className={`w-full p-4 border-b border-border hover:bg-muted transition-colors text-left ${
                  selectedId === thread.id ? "bg-accent/20" : ""
                } ${statusColors[thread.status]}`}
              >
                <div className="flex gap-3 items-start">
                  <Avatar className="h-10 w-10 flex-shrink-0">
                    <AvatarFallback>{contact?.name[0]?.toUpperCase() || "?"}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-card-foreground truncate">{contact?.name || "Unknown"}</h3>
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-medium flex-shrink-0 ${
                          channelColors[thread.channel]
                        }`}
                      >
                        {thread.channel}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {contact?.email || contact?.phone || "No contact info"}
                    </p>
                    <div className="flex items-center justify-between gap-1 mt-1">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                          thread.status === "ACTIVE"
                            ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                            : thread.status === "PENDING"
                              ? "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300"
                              : "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
                        }`}
                      >
                        {thread.status}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock size={12} />
                        <span>{formatTime(thread.updatedAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
