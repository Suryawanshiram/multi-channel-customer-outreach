"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("test@gmail.com"); // ✅ Default test email
  const [password, setPassword] = useState("123456"); // ✅ Default test password
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [debugInfo, setDebugInfo] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setError("");
    setDebugInfo("");
    setLoading(true);

    try {
      console.log("[v0] Submitting signin form with:", email);

      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      const data = await res.json();
      console.log("[v0] Signin response:", data);

      if (!data.success) {
        setError(data.error || "Failed to sign in");
        return;
      }

      console.log("[v0] Signin successful, redirecting...");
      setDebugInfo("Login successful! Redirecting...");

      // small delay for cookie to persist
      await new Promise((resolve) => setTimeout(resolve, 500));

      router.push("/"); // ✅ Navigate to dashboard/home
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "An error occurred";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-semibold">Sign In</CardTitle>
          <CardDescription>
            Use demo credentials to access the dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            {error && (
              <div className="text-sm text-destructive bg-destructive/10 p-2 rounded">
                {error}
              </div>
            )}
            {debugInfo && (
              <div className="text-sm text-muted-foreground bg-muted p-2 rounded">
                {debugInfo}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground mt-2">
              Don't have an account?{" "}
              <Link
                href="/auth/signup"
                className="text-primary hover:underline font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// "use client";

// import type React from "react";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// export default function SignInPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [debugInfo, setDebugInfo] = useState("");

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setError("");
//     setLoading(true);

//     try {
//       const res = await fetch("/api/auth/signin", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//         credentials: "include",
//       });

//       const data = await res.json();

//       if (!data.success) {
//         setError(data.error || "Failed to sign in");
//         return;
//       }

//       console.log("[v0] Signin successful, redirecting...");
//       await new Promise((resolve) => setTimeout(resolve, 300)); // small delay to ensure cookie set
//       router.push("/"); // ✅ navigate
//     } catch (err) {
//       console.error("[v0] Signin exception:", err);
//       setError("An error occurred. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Demo credentials hint
//   const fillDemoCredentials = () => {
//     setEmail("user@example.com");
//     setPassword("password123");
//     setDebugInfo("Demo credentials filled. Click Sign In to proceed.");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
//       <Card className="w-full max-w-md">
//         <CardHeader className="space-y-2 text-center">
//           <CardTitle className="text-2xl">Sign In</CardTitle>
//           <CardDescription>
//             Enter your credentials to access the dashboard
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="space-y-2">
//               <label htmlFor="email" className="text-sm font-medium">
//                 Email
//               </label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="you@example.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 disabled={loading}
//               />
//             </div>

//             <div className="space-y-2">
//               <label htmlFor="password" className="text-sm font-medium">
//                 Password
//               </label>
//               <Input
//                 id="password"
//                 type="password"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 disabled={loading}
//               />
//             </div>

//             {error && (
//               <div className="text-sm text-destructive bg-destructive/10 p-2 rounded">
//                 {error}
//               </div>
//             )}

//             {debugInfo && (
//               <div className="text-sm text-muted-foreground bg-muted p-2 rounded">
//                 {debugInfo}
//               </div>
//             )}

//             <Button type="submit" className="w-full" disabled={loading}>
//               {loading ? "Signing in..." : "Sign In"}
//             </Button>
//           </form>

//           <div className="mt-4 text-center">
//             <Button
//               type="button"
//               variant="outline"
//               className="w-full mb-4 bg-transparent"
//               onClick={fillDemoCredentials}
//               disabled={loading}
//             >
//               Try Demo Credentials
//             </Button>
//             <p className="text-sm text-muted-foreground">
//               Demo: user@example.com / password123
//             </p>
//             <p className="text-sm text-muted-foreground mt-2">
//               Don't have an account?{" "}
//               <Link
//                 href="/auth/signup"
//                 className="text-primary hover:underline font-medium"
//               >
//                 Sign up
//               </Link>
//             </p>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
