import { type NextRequest, NextResponse } from "next/server"
import { mockDb } from "@/lib/mock-db"

export async function GET(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("auth_session")?.value

    if (!sessionToken) {
      return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 })
    }

    const session = await mockDb.auth.getSession(sessionToken)

    if (!session) {
      return NextResponse.json({ success: false, error: "Session invalid or expired" }, { status: 401 })
    }

    return NextResponse.json({
      success: true,
      user: {
        id: session.userId,
        email: session.email,
        name: session.name,
        teamId: session.teamId,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to get session" }, { status: 400 })
  }
}
