import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const smsNumber = process.env.TWILIO_PHONE_NUMBER;
const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER;

if (!accountSid || !authToken) {
  throw new Error("Missing Twilio credentials in environment variables.");
}

export const twilioClient = twilio(accountSid, authToken);

export async function sendSMS(to: string, body: string) {
  if (!smsNumber) throw new Error("TWILIO_PHONE_NUMBER not configured");

  const message = await twilioClient.messages.create({
    body,
    from: smsNumber,
    to,
  });

  return {
    success: true,
    sid: message.sid,
    status: message.status,
  };
}

export async function sendWhatsApp(to: string, body: string) {
  if (!whatsappNumber) throw new Error("TWILIO_WHATSAPP_NUMBER not configured");

  const message = await twilioClient.messages.create({
    body,
    from: `whatsapp:${whatsappNumber}`,
    to: `whatsapp:${to}`,
  });

  return {
    success: true,
    sid: message.sid,
    status: message.status,
  };
}

export async function getMessageStatus(messageId: string) {
  const message = await twilioClient.messages(messageId).fetch();
  return {
    status: message.status,
    errorCode: message.errorCode,
    errorMessage: message.errorMessage,
  };
}

/// import twilio from "twilio";

// const accountSid = process.env.TWILIO_ACCOUNT_SID;
// const authToken = process.env.TWILIO_AUTH_TOKEN;
// const smsNumber = process.env.TWILIO_PHONE_NUMBER; // e.g. +15017122661
// const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER; // e.g. +14155238886

// if (!accountSid || !authToken) {
//   throw new Error(
//     "❌ Missing Twilio credentials. Please set TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN in your .env.local"
//   );
// }

// export const twilioClient = twilio(accountSid, authToken);

// /**
//  * Send an SMS message
//  */
// export async function sendSMS(to: string, body: string) {
//   try {
//     if (!smsNumber) throw new Error("TWILIO_PHONE_NUMBER not configured");

//     const message = await twilioClient.messages.create({
//       body,
//       from: smsNumber,
//       to,
//     });

//     console.log(`✅ SMS sent to ${to}: ${message.sid}`);

//     return {
//       success: true,
//       messageId: message.sid,
//       status: message.status,
//     };
//   } catch (error: any) {
//     console.error("❌ Error sending SMS:", error.message);
//     throw new Error(`Failed to send SMS: ${error.message}`);
//   }
// }

// /**
//  * Send a WhatsApp message
//  */
// export async function sendWhatsApp(to: string, body: string) {
//   try {
//     if (!whatsappNumber)
//       throw new Error("TWILIO_WHATSAPP_NUMBER not configured");

//     const message = await twilioClient.messages.create({
//       body,
//       from: `whatsapp:${whatsappNumber}`,
//       to: `whatsapp:${to}`,
//     });

//     console.log(`✅ WhatsApp message sent to ${to}: ${message.sid}`);

//     return {
//       success: true,
//       messageId: message.sid,
//       status: message.status,
//     };
//   } catch (error: any) {
//     console.error("❌ Error sending WhatsApp:", error.message);
//     throw new Error(`Failed to send WhatsApp message: ${error.message}`);
//   }
// }

// /**
//  * Fetch message delivery status
//  */
// export async function getMessageStatus(messageId: string) {
//   try {
//     const message = await twilioClient.messages(messageId).fetch();

//     return {
//       status: message.status,
//       errorCode: message.errorCode,
//       errorMessage: message.errorMessage,
//     };
//   } catch (error: any) {
//     console.error("❌ Error fetching message status:", error.message);
//     throw new Error(`Failed to fetch message status: ${error.message}`);
//   }
// }
