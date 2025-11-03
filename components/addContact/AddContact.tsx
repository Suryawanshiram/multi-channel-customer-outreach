"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock } from "lucide-react";

export default function AddContact() {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [method, setMethod] = useState<"sms" | "whatsapp">("sms");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "pending" | "verified">("idle");

  const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;

  // ✅ Send OTP (SMS or WhatsApp)
  const sendCode = async () => {
    if (!phone) return alert("Please enter phone number");
    setLoading(true);
    setStatus("pending");

    const res = await fetch(
      method === "sms" ? "/api/verify/start" : "/api/send-whatsapp-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formattedPhone }),
      }
    );

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      alert(
        method === "sms"
          ? "📱 SMS OTP sent successfully!"
          : "💬 WhatsApp OTP sent successfully!"
      );
      setStep(2);
    } else {
      setStatus("idle");
      alert(`❌ Failed to send OTP: ${data.error}`);
    }
  };

  // ✅ Verify OTP
  const verifyCode = async () => {
    if (!code) return alert("Please enter the 6-digit code");
    setLoading(true);

    const res = await fetch(
      method === "sms" ? "/api/verify/check" : "/api/verify-whatsapp-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formattedPhone, code }),
      }
    );

    const data = await res.json();
    setLoading(false);

    if (data.verified) {
      setStatus("verified");
      alert("✅ Number verified successfully!");
    } else {
      setStatus("pending");
      alert("❌ Invalid or expired OTP. Try again.");
    }
  };

  return (
    <div className="p-6 flex flex-col items-center justify-center space-y-8">
      {/* Step 1 - Phone input */}
      {step === 1 && (
        <div className="flex flex-col items-center justify-center w-full max-w-sm space-y-6">
          <input
            type="text"
            placeholder="+919970618010"
            className="border border-gray-300 p-3 rounded-lg w-full bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          {/* Choose verification method */}
          <div className="flex gap-4">
            <Button
              variant={method === "sms" ? "default" : "outline"}
              onClick={() => setMethod("sms")}
            >
              SMS
            </Button>
            <Button
              variant={method === "whatsapp" ? "default" : "outline"}
              onClick={() => setMethod("whatsapp")}
            >
              WhatsApp
            </Button>
          </div>

          <Button
            className="w-full py-2 text-white rounded-lg"
            onClick={sendCode}
            disabled={loading}
          >
            {loading
              ? "Sending..."
              : method === "sms"
              ? "Send SMS OTP"
              : "Send WhatsApp OTP"}
          </Button>
        </div>
      )}

      {/* Step 2 - OTP verification */}
      {step === 2 && (
        <div className="flex flex-col items-center justify-center w-full max-w-sm space-y-6">
          <p className="text-gray-700 text-sm">
            Enter the 6-digit code sent via {method.toUpperCase()}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center w-full gap-4">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              className="border border-gray-300 p-3 rounded-lg w-full sm:w-2/3 text-center tracking-widest text-lg bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <Button
              onClick={verifyCode}
              disabled={loading}
              className="w-full sm:w-1/3 py-2 text-white rounded-lg"
            >
              {loading ? "Verifying..." : "Verify"}
            </Button>
          </div>

          {/* Status indicator */}
          <div className="flex items-center gap-2 mt-4">
            {status === "pending" && (
              <>
                <Clock className="text-yellow-500 w-5 h-5" />
                <span className="text-yellow-600">Pending verification...</span>
              </>
            )}
            {status === "verified" && (
              <>
                <CheckCircle className="text-green-500 w-5 h-5" />
                <span className="text-green-600 font-medium">
                  Verified successfully!
                </span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// "use client";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { CheckCircle2, Clock, MessageCircle } from "lucide-react";

// export default function AddContact() {
//   const [phone, setPhone] = useState("");
//   const [code, setCode] = useState("");
//   const [channel, setChannel] = useState<"sms" | "whatsapp">("sms");
//   const [step, setStep] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState<"idle" | "pending" | "verified">("idle");

//   const sendCode = async () => {
//     if (!phone) return alert("Please enter phone number");
//     const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;
//     setLoading(true);

//     const res = await fetch("/api/verify/start", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ phone: formattedPhone, channel }),
//     });

//     const data = await res.json();
//     setLoading(false);

//     if (data.success) {
//       alert(`OTP sent via ${channel.toUpperCase()}!`);
//       setStatus("pending");
//       setStep(2);
//     } else {
//       alert(`Failed: ${data.error}`);
//     }
//   };

//   const verifyCode = async () => {
//     if (!code) return alert("Enter the 6-digit code");
//     const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;
//     setLoading(true);

//     const res = await fetch("/api/verify/check", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ phone: formattedPhone, code }),
//     });

//     const data = await res.json();
//     setLoading(false);

//     if (data.verified) {
//       setStatus("verified");
//       alert("✅ Verified successfully!");
//     } else {
//       alert("❌ Invalid or expired code");
//     }
//   };

//   const renderStatus = () => {
//     if (status === "pending") {
//       return (
//         <div className="flex items-center justify-center gap-2 text-yellow-600 bg-yellow-100 px-4 py-2 rounded-md w-full text-center">
//           <Clock className="w-4 h-4" />
//           <span>OTP sent ({channel.toUpperCase()}) — pending verification</span>
//         </div>
//       );
//     }
//     if (status === "verified") {
//       return (
//         <div className="flex items-center justify-center gap-2 text-green-600 bg-green-100 px-4 py-2 rounded-md w-full text-center">
//           <CheckCircle2 className="w-5 h-5" />
//           <span>Phone verified via {channel.toUpperCase()}</span>
//         </div>
//       );
//     }
//     return null;
//   };

//   return (
//     <div className="p-6 flex flex-col items-center justify-center space-y-8">
//       {step === 1 && (
//         <div className="flex flex-col items-center justify-center w-full max-w-sm space-y-4">
//           <input
//             type="text"
//             placeholder="+919970618010"
//             className="border border-gray-300 p-3 rounded-lg w-full bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//           />

//           {/* ✅ Select Channel */}
//           <div className="flex items-center gap-4">
//             <label className="flex items-center gap-2">
//               <input
//                 type="radio"
//                 value="sms"
//                 checked={channel === "sms"}
//                 onChange={() => setChannel("sms")}
//               />
//               <span>SMS</span>
//             </label>
//             <label className="flex items-center gap-2">
//               <input
//                 type="radio"
//                 value="whatsapp"
//                 checked={channel === "whatsapp"}
//                 onChange={() => setChannel("whatsapp")}
//               />
//               <MessageCircle className="w-4 h-4 text-green-600" />
//               <span>WhatsApp</span>
//             </label>
//           </div>

//           <Button onClick={sendCode} disabled={loading} className="w-full py-2">
//             {loading
//               ? `Sending via ${channel}...`
//               : `Send OTP via ${channel.toUpperCase()}`}
//           </Button>
//         </div>
//       )}

//       {step === 2 && (
//         <div className="flex flex-col items-center justify-center w-full max-w-sm space-y-6">
//           {renderStatus()}
//           <input
//             type="text"
//             placeholder="Enter 6-digit OTP"
//             maxLength={6}
//             className="border border-gray-300 p-3 rounded-lg w-full text-center tracking-widest text-lg bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={code}
//             onChange={(e) => setCode(e.target.value)}
//           />
//           <Button
//             onClick={verifyCode}
//             disabled={loading || status === "verified"}
//           >
//             {loading ? "Verifying..." : "Verify Code"}
//           </Button>
//         </div>
//       )}
//     </div>
//   );
// }

// "use client";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { CheckCircle2, Clock } from "lucide-react";

// export default function AddContact() {
//   const [phone, setPhone] = useState("");
//   const [code, setCode] = useState("");
//   const [step, setStep] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState<"idle" | "pending" | "verified">("idle");

//   // Send OTP to entered phone
//   const sendCode = async () => {
//     if (!phone) return alert("Please enter phone number");
//     const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;
//     setLoading(true);

//     const res = await fetch("/api/verify/start", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ phone: formattedPhone }),
//     });

//     const data = await res.json();
//     setLoading(false);

//     if (data.success) {
//       alert("OTP sent successfully!");
//       setStatus("pending");
//       setStep(2);
//     } else {
//       alert(`Failed to send OTP: ${data.error}`);
//     }
//   };

//   // Verify OTP
//   const verifyCode = async () => {
//     if (!code) return alert("Enter the 6-digit code");
//     const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;
//     setLoading(true);

//     const res = await fetch("/api/verify/check", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ phone: formattedPhone, code }),
//     });

//     const data = await res.json();
//     setLoading(false);

//     if (data.verified) {
//       alert("✅ Phone verified successfully!");
//       setStatus("verified");
//     } else {
//       alert("❌ Invalid or expired code. Try again.");
//     }
//   };

//   // Status line with icons
//   const renderStatus = () => {
//     if (status === "pending") {
//       return (
//         <div className="flex items-center justify-center gap-2 text-yellow-600 bg-yellow-100 px-4 py-2 rounded-md w-full text-center">
//           <Clock className="w-4 h-4" />
//           <span>OTP sent — pending verification</span>
//         </div>
//       );
//     }

//     if (status === "verified") {
//       return (
//         <div className="flex items-center justify-center gap-2 text-green-600 bg-green-100 px-4 py-2 rounded-md w-full text-center">
//           <CheckCircle2 className="w-5 h-5" />
//           <span>Phone verified successfully</span>
//         </div>
//       );
//     }

//     return null;
//   };

//   return (
//     <div className="p-6 flex flex-col items-center justify-center space-y-8">
//       {step === 1 && (
//         <div className="flex flex-col items-center justify-center w-full max-w-sm space-y-4">
//           <input
//             type="text"
//             placeholder="+919970618010"
//             className="border border-gray-300 p-3 rounded-lg w-full bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//           />

//           <Button
//             className="w-full py-2 text-white rounded-lg flex items-center justify-center gap-2"
//             onClick={sendCode}
//             disabled={loading}
//           >
//             {loading ? "Sending..." : "Send Verification SMS"}
//           </Button>
//         </div>
//       )}

//       {step === 2 && (
//         <div className="flex flex-col items-center justify-center w-full max-w-sm space-y-6">
//           {/* ✅ Status Bar */}
//           {renderStatus()}

//           <p className="text-gray-700 text-sm">
//             Enter the 6-digit OTP sent to your phone
//           </p>

//           <div className="flex flex-col sm:flex-row items-center justify-center w-full gap-4">
//             <input
//               type="text"
//               placeholder="Enter 6-digit OTP"
//               maxLength={6}
//               className="border border-gray-300 p-3 rounded-lg w-full sm:w-2/3 text-center tracking-widest text-lg bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
//               value={code}
//               onChange={(e) => setCode(e.target.value)}
//             />
//             <Button
//               onClick={verifyCode}
//               disabled={loading || status === "verified"}
//               className="w-full sm:w-1/3 py-2 text-white rounded-lg"
//             >
//               {loading ? "Verifying..." : "Verify Code"}
//             </Button>
//           </div>

//           {/* ✅ Verified State */}
//           {status === "verified" && (
//             <div className="mt-4 w-full text-center">
//               <Button
//                 variant="outline"
//                 className="text-green-600 border-green-600 hover:bg-green-100"
//               >
//                 <CheckCircle2 className="w-4 h-4 mr-2" />
//                 Verified & Added Successfully
//               </Button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
