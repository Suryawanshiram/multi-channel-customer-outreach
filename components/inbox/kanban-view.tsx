"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MainLayout } from "@/components/layout/main-layout"
import { Clock } from "lucide-react"

interface User {
  id: string
  email: string
  name: string
  teamId: string
}

interface Thread {
  id: string
  contactId: string
  channel: string
  status: "ACTIVE" | "CLOSED" | "ARCHIVED" | "PENDING"
  assignedTo?: string
  updatedAt: Date
}

interface Contact {
  id: string
  name: string
  email?: string
  phone?: string
}

const channelIcons: Record<string, string> = {
  SMS: "📱",
  WHATSAPP: "💬",
  EMAIL: "📧",
  TWITTER: "𝕏",
  FACEBOOK_MESSENGER: "👤",
}

const statusColumns = ["PENDING", "ACTIVE", "CLOSED"] as const

export function KanbanView() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [threads, setThreads] = useState<Thread[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me")
        if (!res.ok) {
          router.push("/auth/signin")
          return
        }
        const data = await res.json()
        if (data.success) {
          setUser(data.user)
        } else {
          router.push("/auth/signin")
        }
      } catch (error) {
        router.push("/auth/signin")
      }
    }

    checkAuth()
  }, [router])

  useEffect(() => {
    if (!user) return

    const fetchData = async () => {
      try {
        const [threadsRes, contactsRes] = await Promise.all([fetch("/api/threads"), fetch("/api/contacts")])

        const threadsData = await threadsRes.json()
        const contactsData = await contactsRes.json()

        setThreads(threadsData)
        setContacts(contactsData)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - new Date(date).getTime()
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (hours < 1) return "Now"
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return new Date(date).toLocaleDateString()
  }

  const getContactName = (contactId: string) => {
    return contacts.find((c) => c.id === contactId)?.name || "Unknown"
  }

  const getThreadsByStatus = (status: string) => {
    return threads.filter((t) => t.status === status)
  }

  if (!user || loading) {
    return (
      <MainLayout user={user}>
        <div className="flex items-center justify-center h-full">
          <p className="text-muted-foreground">Loading inbox...</p>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Unified Inbox</h1>
          <p className="text-muted-foreground mt-1">Manage all conversations across channels</p>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 overflow-x-auto pb-6">
          {statusColumns.map((status) => {
            const statusThreads = getThreadsByStatus(status)
            const statusLabels: Record<string, string> = {
              PENDING: "Pending",
              ACTIVE: "Active",
              CLOSED: "Closed",
            }

            return (
              <div key={status} className="flex-1 min-w-80">
                <div className="bg-muted/50 rounded-lg border border-border p-4 h-full">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold text-foreground">{statusLabels[status]}</h2>
                    <Badge variant="secondary">{statusThreads.length}</Badge>
                  </div>

                  {/* Thread Cards */}
                  <div className="space-y-3 max-h-[600px] overflow-y-auto">
                    {statusThreads.length === 0 ? (
                      <p className="text-sm text-muted-foreground text-center py-8">No threads</p>
                    ) : (
                      statusThreads.map((thread) => (
                        <Card
                          key={thread.id}
                          className="p-4 cursor-pointer hover:shadow-md transition-shadow bg-card hover:bg-accent/5"
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2 flex-1 min-w-0">
                                <span className="text-xl flex-shrink-0">{channelIcons[thread.channel] || "💬"}</span>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-sm truncate">{getContactName(thread.contactId)}</p>
                                </div>
                              </div>
                              <Badge variant="outline" className="text-xs flex-shrink-0">
                                {thread.channel}
                              </Badge>
                            </div>

                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>{formatTime(thread.updatedAt)}</span>
                              </div>
                              {thread.assignedTo && (
                                <Badge variant="secondary" className="text-xs">
                                  Assigned
                                </Badge>
                              )}
                            </div>
                          </div>
                        </Card>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </MainLayout>
  )
}
