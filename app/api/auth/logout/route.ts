import { type NextRequest, NextResponse } from "next/server"
import { mockDb } from "@/lib/mock-db"

export async function POST(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("auth_session")?.value

    if (sessionToken) {
      await mockDb.auth.logout(sessionToken)
    }

    const response = NextResponse.json({ success: true })

    // Clear session cookie
    response.cookies.set("auth_session", "", {
      httpOnly: true,
      maxAge: 0,
      path: "/",
    })

    return response
  } catch (error) {
    return NextResponse.json({ success: false, error: "Logout failed" }, { status: 400 })
  }
}
