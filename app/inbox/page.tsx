"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { KanbanView } from "@/components/inbox/kanban-view"

export default function InboxPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me")
        if (!res.ok) {
          router.push("/auth/signin")
          return
        }
        setIsAuthenticated(true)
      } catch (error) {
        router.push("/auth/signin")
      }
    }

    checkAuth()
  }, [router])

  if (!isAuthenticated) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return <KanbanView />
}
