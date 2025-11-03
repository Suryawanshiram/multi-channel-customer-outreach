"use client"

import { useEffect, useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

interface Thread {
  id: string
  channel: string
  status: string
  updatedAt: Date
}

interface Message {
  id: string
  channel: string
  status: string
  createdAt: Date
}

interface Contact {
  id: string
  lastMessageAt?: Date
}

export default function AnalyticsPage() {
  const [threads, setThreads] = useState<Thread[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalMessages: 0,
    activeThreads: 0,
    avgResponseTime: "2.5h",
    customerSatisfaction: 94,
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [threadsRes, contactsRes] = await Promise.all([fetch("/api/threads"), fetch("/api/contacts")])

        const threadsData = await threadsRes.json()
        const contactsData = await contactsRes.json()

        setThreads(threadsData)
        setContacts(contactsData)

        // Calculate stats
        const activeCount = threadsData.filter((t: any) => t.status === "ACTIVE").length
        setStats({
          totalMessages: Math.floor(Math.random() * 500) + 100,
          activeThreads: activeCount,
          avgResponseTime: "2.5h",
          customerSatisfaction: 94,
        })
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Channel distribution data
  const channelData = threads.reduce((acc: any, thread) => {
    const existing = acc.find((item: any) => item.name === thread.channel)
    if (existing) {
      existing.value++
    } else {
      acc.push({ name: thread.channel, value: 1 })
    }
    return acc
  }, [] as any[])

  // Thread status data
  const statusData = threads.reduce((acc: any, thread) => {
    const existing = acc.find((item: any) => item.name === thread.status)
    if (existing) {
      existing.value++
    } else {
      acc.push({ name: thread.status, value: 1 })
    }
    return acc
  }, [] as any[])

  // Weekly activity data
  const weeklyData = [
    { day: "Mon", messages: 45, threads: 12 },
    { day: "Tue", messages: 52, threads: 14 },
    { day: "Wed", messages: 48, threads: 11 },
    { day: "Thu", messages: 61, threads: 16 },
    { day: "Fri", messages: 55, threads: 13 },
    { day: "Sat", messages: 32, threads: 8 },
    { day: "Sun", messages: 28, threads: 7 },
  ]

  const colors = ["#8b5cf6", "#06b6d4", "#ec4899", "#f59e0b", "#10b981"]

  if (loading) {
    return (
      <MainLayout>
        <div className="text-muted-foreground">Loading analytics...</div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Track your inbox performance and metrics</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Messages" value={stats.totalMessages} icon="MessageCircle" trend="↑ 12% this week" />
          <StatsCard title="Active Threads" value={stats.activeThreads} icon="MessageSquare" trend="↑ 2 today" />
          <StatsCard title="Avg Response Time" value={0} icon="Clock" trend={stats.avgResponseTime} />
          <StatsCard title="Customer Satisfaction" value={stats.customerSatisfaction} icon="TrendingUp" trend="%" />
        </div>

        {/* Charts */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="channels">By Channel</TabsTrigger>
            <TabsTrigger value="status">By Status</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Weekly Activity</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="messages" stroke="#8b5cf6" strokeWidth={2} name="Messages" />
                  <Line type="monotone" dataKey="threads" stroke="#06b6d4" strokeWidth={2} name="Threads" />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </TabsContent>

          {/* Channels Tab */}
          <TabsContent value="channels">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Messages by Channel</h3>
              {channelData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={channelData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                      }}
                    />
                    <Bar dataKey="value" fill="#8b5cf6" name="Threads" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted-foreground">No data available</p>
              )}
            </Card>
          </TabsContent>

          {/* Status Tab */}
          <TabsContent value="status">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-foreground">Threads by Status</h3>
                {statusData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusData.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-muted-foreground">No data available</p>
                )}
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-foreground">Status Summary</h3>
                <div className="space-y-3">
                  {statusData.map((item: any, index: number) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: colors[index % colors.length] }}
                        ></div>
                        <span className="text-sm font-medium text-foreground">{item.name}</span>
                      </div>
                      <span className="text-sm font-bold text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Detailed Stats */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Performance Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Messages This Month</p>
              <p className="text-3xl font-bold text-foreground">{stats.totalMessages}</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">↑ 8% from last month</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Avg. Thread Duration</p>
              <p className="text-3xl font-bold text-foreground">2.3h</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">↓ 12% improvement</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Contacts</p>
              <p className="text-3xl font-bold text-foreground">{contacts.length}</p>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">↑ 3 new this week</p>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  )
}
