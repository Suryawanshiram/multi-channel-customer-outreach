import { NextResponse } from "next/server";
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID!,
  process.env.TWILIO_AUTH_TOKEN!
);

export async function POST(req: Request) {
  try {
    const { phone, code, channel = "sms" } = await req.json();

    if (!phone || !code) {
      return NextResponse.json(
        { success: false, error: "Phone and code are required" },
        { status: 400 }
      );
    }

    // Proper formatting of phone number
    const formattedPhone = phone.startsWith("+") ? phone : `+${phone}`;

    // WhatsApp channel requires prefixing the "To" with "whatsapp:"
    const to =
      channel === "whatsapp" ? `whatsapp:${formattedPhone}` : formattedPhone;

    const verificationCheck = await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
      .verificationChecks.create({
        to,
        code,
      });

    const verified = verificationCheck.status === "approved";

    return NextResponse.json({ success: true, verified });
  } catch (error: any) {
    console.error("❌ Error verifying code:", error?.message || error);
    return NextResponse.json(
      { success: false, error: error?.message || "Verification failed" },
      { status: 500 }
    );
  }
}

// import { NextResponse } from "next/server";
// import twilio from "twilio";

// const client = twilio(
//   process.env.TWILIO_ACCOUNT_SID!,
//   process.env.TWILIO_AUTH_TOKEN!
// );

// export async function POST(req: Request) {
//   try {
//     const { phone, code } = await req.json();

//     if (!phone || !code) {
//       return NextResponse.json(
//         { success: false, error: "Phone and code are required" },
//         { status: 400 }
//       );
//     }

//     const verificationCheck = await client.verify.v2
//       .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
//       .verificationChecks.create({
//         to: phone.startsWith("+") ? phone : `+${phone}`,
//         code,
//       });

//     const verified = verificationCheck.status === "approved";

//     return NextResponse.json({ success: true, verified });
//   } catch (error: any) {
//     console.error("❌ Error verifying code:", error?.message || error);
//     return NextResponse.json(
//       { success: false, error: error?.message || "Verification failed" },
//       { status: 500 }
//     );
//   }
// }
