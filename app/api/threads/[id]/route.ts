import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params

    const threads = await prisma.thread.findMany({})
    const thread = threads.find((t: any) => t.id === id)

    if (!thread) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 })
    }

    return NextResponse.json(thread)
  } catch (error) {
    console.error("Error fetching thread:", error)
    return NextResponse.json({ error: "Failed to fetch thread" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const { status, subject, assignedTo } = await request.json()

    const thread = await prisma.thread.update(
      { id },
      {
        ...(status && { status }),
        ...(subject && { subject }),
        ...(assignedTo !== undefined && { assignedTo }),
      },
    )

    return NextResponse.json(thread)
  } catch (error) {
    console.error("Error updating thread:", error)
    return NextResponse.json({ error: "Failed to update thread" }, { status: 500 })
  }
}
