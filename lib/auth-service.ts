// Authentication service with mock user management
// This provides the foundation for team-based auth

interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: "admin" | "team-lead" | "member"
  teamId: string
  status: "active" | "away" | "offline"
  lastSeen: Date
}

interface Team {
  id: string
  name: string
  logo?: string
  members: User[]
  createdAt: Date
  plan: "free" | "pro" | "enterprise"
}

// Mock current user and team
export const mockCurrentUser: User = {
  id: "user_1",
  email: "alex@company.com",
  name: "Alex Johnson",
  avatar: "https://avatar.vercel.sh/alex",
  role: "admin",
  teamId: "team_1",
  status: "active",
  lastSeen: new Date(),
}

export const mockTeam: Team = {
  id: "team_1",
  name: "TechCorp Support",
  members: [
    mockCurrentUser,
    {
      id: "user_2",
      email: "sarah@company.com",
      name: "Sarah Chen",
      avatar: "https://avatar.vercel.sh/sarah",
      role: "team-lead",
      teamId: "team_1",
      status: "active",
      lastSeen: new Date(Date.now() - 5 * 60000),
    },
    {
      id: "user_3",
      email: "mike@company.com",
      name: "Mike Rodriguez",
      avatar: "https://avatar.vercel.sh/mike",
      role: "member",
      teamId: "team_1",
      status: "away",
      lastSeen: new Date(Date.now() - 20 * 60000),
    },
  ],
  createdAt: new Date("2024-01-15"),
  plan: "pro",
}

export function getCurrentUser(): User {
  return mockCurrentUser
}

export function getTeam(): Team {
  return mockTeam
}

export function updateUserStatus(userId: string, status: "active" | "away" | "offline"): void {
  const user = mockTeam.members.find((u) => u.id === userId)
  if (user) {
    user.status = status
    user.lastSeen = new Date()
  }
}
