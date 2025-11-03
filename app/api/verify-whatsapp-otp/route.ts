import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { code } = await req.json();

    if (!code) {
      return NextResponse.json(
        { success: false, error: "Code required" },
        { status: 400 }
      );
    }

    // Compare with stored code (for demo only)
    const valid = code === globalThis.tempOTP;

    if (valid) {
      globalThis.tempOTP = null;
      return NextResponse.json({ success: true, verified: true });
    }

    return NextResponse.json({ success: false, verified: false });
  } catch (error) {
    console.error("❌ Verification error:", error);
    return NextResponse.json(
      { success: false, error: "Verification failed" },
      { status: 500 }
    );
  }
}
