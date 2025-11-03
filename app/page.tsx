"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { MainLayout } from "@/components/layout/main-layout"
import { ThreadList } from "@/components/inbox/thread-list"
import { StatsCard } from "@/components/dashboard/stats-card"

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
  status: string
  assignedTo?: string
  updatedAt: Date
}

interface Contact {
  id: string
  name: string
  lastMessageAt?: Date
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [threads, setThreads] = useState<Thread[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    activeThreads: 0,
    pendingThreads: 0,
    totalContacts: 0,
    today: 0,
  })

  useEffect(() => {
    const fetchUser = async () => {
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
        console.error("Error fetching user:", error)
        router.push("/auth/signin")
      }
    }

    fetchUser()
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

        // Calculate stats
        const now = new Date()
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())

        setStats({
          activeThreads: threadsData.filter((t: any) => t.status === "ACTIVE").length,
          pendingThreads: threadsData.filter((t: any) => t.status === "PENDING").length,
          totalContacts: contactsData.length,
          today: threadsData.filter((t: any) => new Date(t.updatedAt) >= todayStart).length,
        })
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  if (!user || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="mb-4 text-xl font-semibold">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <MainLayout user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, {user.name}!</h1>
            <p className="text-muted-foreground mt-1">Here's your inbox overview.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Active Threads" value={stats.activeThreads} icon="MessageCircle" trend="+12%" />
          <StatsCard title="Pending" value={stats.pendingThreads} icon="Clock" trend="2 urgent" />
          <StatsCard title="Total Contacts" value={stats.totalContacts} icon="Users" trend="+3 new" />
          <StatsCard title="Today" value={stats.today} icon="TrendingUp" trend="messages" />
        </div>

        {/* Recent Threads */}
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">Recent Conversations</h2>
            <a href="/inbox" className="text-primary hover:text-primary/80 text-sm font-medium">
              View All
            </a>
          </div>

          {threads.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">No conversations yet</div>
          ) : (
            <ThreadList threads={threads.slice(0, 5)} contacts={contacts} />
          )}
        </div>
      </div>
    </MainLayout>
  )
}
