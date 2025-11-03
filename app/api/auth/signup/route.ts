import { type NextRequest, NextResponse } from "next/server"
import { mockDb } from "@/lib/mock-db"
import { z } from "zod"

const signupSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(1, "Name is required"),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, name } = signupSchema.parse(body)

    const { user, sessionToken } = await mockDb.auth.signup(email, password, name)

    const response = NextResponse.json({ success: true, user }, { status: 201 })

    // Set session cookie
    response.cookies.set("auth_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    })

    return response
  } catch (error) {
    const message = error instanceof Error ? error.message : "Signup failed"
    return NextResponse.json({ success: false, error: message }, { status: 400 })
  }
}
