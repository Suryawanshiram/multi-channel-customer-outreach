export async function getCurrentUser() {
  // This should be replaced with actual Better Auth session retrieval
  return {
    id: "user-1",
    email: "user@example.com",
    name: "John Doe",
  };
}
// import { type NextRequest, NextResponse } from "next/server";
// import { getCurrentUser } from "./auth-service";
// // import { getCurrentUser } from "@/lib/auth"; // path where your function is

// export async function GET(request: NextRequest) {
//   try {
//     // get user (mock for now)
//     const user = await getCurrentUser();

//     if (!user) {
//       return NextResponse.json(
//         { success: false, error: "User not found" },
//         { status: 401 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       user,
//     });
//   } catch (error) {
//     console.error("Error fetching user:", error);
//     return NextResponse.json(
//       { success: false, error: "Failed to get user" },
//       { status: 400 }
//     );
//   }
// }
