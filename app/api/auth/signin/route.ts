// app/api/auth/signin/route.ts
import { NextRequest, NextResponse } from "next/server";
import { mockDb } from "@/lib/mock-db";
import { z } from "zod";

// Zod schema for validation
const signinSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    console.log("[API] Login attempt:", email);

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password required" },
        { status: 400 }
      );
    }

    // Simulate successful login
    const sessionToken = "session_" + Math.random().toString(36).substring(2);

    const response = NextResponse.json(
      {
        success: true,
        user: { id: "u1", email, name: email.split("@")[0] },
      },
      { status: 200 }
    );

    // ✅ Make sure cookie works in localhost
    response.cookies.set("auth_session", sessionToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // ⛔ important for localhost
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
    });

    // store it temporarily
    globalThis.fakeSession = { token: sessionToken, email };

    return response;
  } catch (error) {
    console.error("[API] Signin error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

// export async function POST(request: NextRequest) {
//   try {
//     // Parse and validate request body
//     const body = await request.json();
//     const { email, password } = signinSchema.parse(body);

//     console.log("[auth] Signin attempt:", email);

//     // Attempt to sign in using mock DB
//     const result = await mockDb.auth.signin(email, password);

//     if (!result?.user || !result?.sessionToken) {
//       console.error("[auth] Invalid credentials for:", email);
//       return NextResponse.json(
//         { success: false, error: "Invalid email or password" },
//         { status: 401 }
//       );
//     }

//     const { user, sessionToken } = result;

//     console.log("[auth] Signin successful for:", user.email);

//     // Create response
//     const response = NextResponse.json(
//       { success: true, user },
//       { status: 200 }
//     );

//     // Set session cookie
//     response.cookies.set("auth_session", sessionToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       maxAge: 7 * 24 * 60 * 60, // 7 days
//       path: "/",
//     });

//     return response;
//   } catch (error) {
//     // Handle validation or general errors
//     if (error instanceof z.ZodError) {
//       return NextResponse.json(
//         { success: false, error: error.errors[0].message },
//         { status: 400 }
//       );
//     }

//     const message = error instanceof Error ? error.message : "Sign in failed";

//     console.error("[auth] Signin error:", message);

//     return NextResponse.json(
//       { success: false, error: message },
//       { status: 401 }
//     );
//   }
// }

// import { prisma } from "@/lib/prisma"
// import { z } from "zod"
// import { NextResponse, type NextRequest } from "next/server"
// import bcrypt from "bcryptjs"

// const signinSchema = z.object({
//   email: z.string().email("Invalid email format"),
//   password: z.string().min(1, "Password is required"),
// })

// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json()
//     const { email, password } = signinSchema.parse(body)

//     const user = await prisma.user.findUnique({
//       where: { email },
//     })

//     if (!user) {
//       return NextResponse.json(
//         { success: false, error: "User not found" },
//         { status: 404 }
//       )
//     }

//     // Compare passwords (assuming hashed in DB)
//     const isMatch = await bcrypt.compare(password, user.passwordHash || "")
//     if (!isMatch) {
//       return NextResponse.json(
//         { success: false, error: "Invalid password" },
//         { status: 401 }
//       )
//     }

//     const sessionToken = `session-${user.id}-${Date.now()}`
//     const response = NextResponse.json({ success: true, user }, { status: 200 })

//     response.cookies.set("auth_session", sessionToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       maxAge: 7 * 24 * 60 * 60, // 7 days
//       path: "/",
//     })

//     return response
//   } catch (error) {
//     const message = error instanceof Error ? error.message : "Sign in failed"
//     console.error("[v0] Signin error:", message)
//     return NextResponse.json({ success: false, error: message }, { status: 401 })
//   }
// }
