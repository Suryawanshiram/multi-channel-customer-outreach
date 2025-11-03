import { NextResponse } from "next/server";
import twilio from "twilio";

const client = twilio(
  process.env.NEXT_PUBLIC_TWILIO_ACCOUNT_SID!,
  process.env.NEXT_PUBLIC_TWILIO_AUTH_TOKEN!
);

export async function POST(req: Request) {
  try {
    const { phone, channel = "sms" } = await req.json();

    if (!phone) {
      return NextResponse.json({ success: false, error: "Phone is required" });
    }

    // Ensure E.164 format
    const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;

    const verification = await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
      .verifications.create({
        to: formattedPhone,
        channel, // 👈 "sms" or "whatsapp"
      });

    console.log("✅ Twilio verification response:", verification.status);

    return NextResponse.json({
      success: true,
      status: verification.status,
      channel,
    });
  } catch (error: any) {
    console.error("❌ Error sending verification code:", error.message);
    return NextResponse.json({ success: false, error: error.message });
  }
}

// import { NextResponse } from "next/server";
// import twilio from "twilio";

// export async function POST(req: Request) {
//   try {
//     const { phone } = await req.json();

//     console.log("📱 Incoming verification request for:", phone);

//     if (!phone) {
//       return NextResponse.json(
//         { success: false, error: "Phone number is required" },
//         { status: 400 }
//       );
//     }

//     // 🔍 Log env vars (DO NOT push these logs in production)
//     console.log("TWILIO_ACCOUNT_SID:", process.env.TWILIO_ACCOUNT_SID);
//     console.log(
//       "TWILIO_AUTH_TOKEN:",
//       process.env.TWILIO_AUTH_TOKEN ? "✅ Loaded" : "❌ Missing"
//     );
//     console.log(
//       "TWILIO_VERIFY_SERVICE_SID:",
//       process.env.TWILIO_VERIFY_SERVICE_SID
//     );

//     const client = twilio(
//       process.env.TWILIO_ACCOUNT_SID!,
//       process.env.TWILIO_AUTH_TOKEN!
//     );

//     const verification = await client.verify.v2
//       .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
//       .verifications.create({ to: phone, channel: "sms" });

//     console.log("✅ Twilio verification response:", verification.status);

//     return NextResponse.json({
//       success: true,
//       status: verification.status,
//     });
//   } catch (error: any) {
//     console.error("❌ Error sending verification code:", error.message);
//     return NextResponse.json(
//       { success: false, error: error.message || "Failed to send code" },
//       { status: 500 }
//     );
//   }
// }
