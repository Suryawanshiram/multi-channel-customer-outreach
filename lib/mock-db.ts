interface User {
  id: string;
  email: string;
  name?: string;
  teamId?: string;
  createdAt: Date;
}

interface Team {
  id: string;
  name: string;
  ownerId: string;
  createdAt: Date;
}

interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  teamId: string;
  createdById: string;
  lastMessageAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface Thread {
  id: string;
  contactId: string;
  teamId: string;
  channel: "SMS" | "WHATSAPP" | "EMAIL" | "TWITTER" | "FACEBOOK_MESSENGER";
  subject?: string;
  status: "ACTIVE" | "CLOSED" | "ARCHIVED" | "PENDING";
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Message {
  id: string;
  threadId: string;
  teamId: string;
  senderId: string;
  content: string;
  channel: "SMS" | "WHATSAPP" | "EMAIL" | "TWITTER" | "FACEBOOK_MESSENGER";
  externalId?: string;
  status: "PENDING" | "SENT" | "DELIVERED" | "READ" | "FAILED";
  attachments: string[];
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface Note {
  id: string;
  threadId: string;
  authorId: string;
  content: string;
  isPrivate: boolean;
  mentions: string[];
  createdAt: Date;
  updatedAt: Date;
}

interface AuthSession {
  userId: string;
  email: string;
  name: string;
  teamId: string;
  createdAt: Date;
  expiresAt: Date;
}

// In-memory database storage
const mockData = {
  users: new Map<string, User>(),
  teams: new Map<string, Team>(),
  contacts: new Map<string, Contact>(),
  threads: new Map<string, Thread>(),
  messages: new Map<string, Message>(),
  notes: new Map<string, Note>(),
  authSessions: new Map<string, AuthSession>(), // Add auth sessions
  passwords: new Map<string, string>(), // userId -> hashedPassword
};

// Initialize with default data
function initializeData() {
  const userId = "user-1";
  const userId2 = "user-2";
  const teamId = "team-1";

  const contactId1 = "contact-1";
  const contactId2 = "contact-2";
  const contactId3 = "contact-3";
  const contactId4 = "contact-4";

  // Create users
  mockData.users.set(userId, {
    id: userId,
    email: "user@example.com",
    name: "John Doe",
    teamId,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  });

  mockData.users.set(userId2, {
    id: userId2,
    email: "agent@example.com",
    name: "Sarah Smith",
    teamId,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
  });

  mockData.passwords.set(userId, hashPassword("password123"));
  mockData.passwords.set(userId2, hashPassword("password123"));

  // Create team
  mockData.teams.set(teamId, {
    id: teamId,
    name: "My Team",
    ownerId: userId,
    createdAt: new Date(),
  });

  // Create contacts
  mockData.contacts.set(contactId1, {
    id: contactId1,
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "+1234567890",
    teamId,
    createdById: userId,
    lastMessageAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  });

  mockData.contacts.set(contactId2, {
    id: contactId2,
    name: "Bob Wilson",
    email: "bob@example.com",
    phone: "+1234567891",
    teamId,
    createdById: userId,
    lastMessageAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  });

  mockData.contacts.set(contactId3, {
    id: contactId3,
    name: "Carol Davis",
    email: "carol@example.com",
    phone: "+1234567892",
    teamId,
    createdById: userId,
    lastMessageAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  });

  mockData.contacts.set(contactId4, {
    id: contactId4,
    name: "Ram Suryawanshi",
    email: "ramsuryawanshi911@gmail.com",
    phone: "+919970618010",
    teamId,
    createdById: userId,
    lastMessageAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  });

  // Create threads
  const threadId1 = "thread-1";
  const threadId2 = "thread-2";
  const threadId3 = "thread-3";
  const threadId4 = "thread-4";

  mockData.threads.set(threadId1, {
    id: threadId1,
    contactId: contactId1,
    teamId,
    channel: "SMS",
    subject: undefined,
    status: "ACTIVE",
    assignedTo: userId,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  });

  mockData.threads.set(threadId2, {
    id: threadId2,
    contactId: contactId2,
    teamId,
    channel: "WHATSAPP",
    subject: undefined,
    status: "ACTIVE",
    assignedTo: userId2,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  });

  mockData.threads.set(threadId3, {
    id: threadId3,
    contactId: contactId3,
    teamId,
    channel: "EMAIL",
    subject: "Project Inquiry",
    status: "PENDING",
    assignedTo: undefined,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  });

  mockData.threads.set(threadId4, {
    id: threadId4,
    contactId: contactId4,
    teamId,
    channel: "WHATSAPP",
    subject: "Ram Suryawanshi",
    status: "ACTIVE",
    assignedTo: userId,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  });

  // Create messages
  mockData.messages.set("msg-1", {
    id: "msg-1",
    threadId: threadId1,
    teamId,
    senderId: contactId1,
    content: "Hi, I wanted to check on the status of my order",
    channel: "SMS",
    status: "DELIVERED",
    attachments: [],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  });

  mockData.messages.set("msg-2", {
    id: "msg-2",
    threadId: threadId1,
    teamId,
    senderId: userId,
    content:
      "Thank you for reaching out! Your order is on its way and should arrive tomorrow.",
    channel: "SMS",
    status: "SENT",
    attachments: [],
    createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
  });

  mockData.messages.set("msg-3", {
    id: "msg-3",
    threadId: threadId2,
    teamId,
    senderId: contactId2,
    content: "I have a quick question about the premium plan features",
    channel: "WHATSAPP",
    status: "READ",
    attachments: [],
    readAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  });

  mockData.messages.set("msg-4", {
    id: "msg-4",
    threadId: threadId2,
    teamId,
    senderId: userId2,
    content: "I'd be happy to help. What would you like to know?",
    channel: "WHATSAPP",
    status: "DELIVERED",
    attachments: [],
    createdAt: new Date(Date.now() - 4.5 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 4.5 * 60 * 60 * 1000),
  });

  mockData.messages.set("msg-5", {
    id: "msg-5",
    threadId: threadId3,
    teamId,
    senderId: contactId3,
    content:
      "Hello, I wanted to inquire about your services for my project. Can you provide more information about pricing?",
    channel: "EMAIL",
    status: "READ",
    attachments: [],
    readAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  });

  // Create notes
  mockData.notes.set("note-1", {
    id: "note-1",
    threadId: threadId1,
    authorId: userId,
    content: "Customer is VIP, handle with priority",
    isPrivate: true,
    mentions: [userId2],
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 60 * 60 * 1000),
  });

  mockData.notes.set("note-2", {
    id: "note-2",
    threadId: threadId3,
    authorId: userId2,
    content: "Needs a detailed proposal. Recommended for follow-up",
    isPrivate: false,
    mentions: [userId],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  });
}

// Initialize on load
if (typeof window === "undefined") {
  initializeData();
}

function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

// Simple password hashing (for demo - use bcrypt in production)
function hashPassword(password: string): string {
  return Buffer.from(password).toString("base64");
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

function generateSessionToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export const mockDb = {
  // User operations
  user: {
    findFirst: async () => mockData.users.values().next().value,
    findUnique: async (where: { id: string }) => mockData.users.get(where.id),
  },

  // Team operations
  team: {
    findFirst: async () => mockData.teams.values().next().value,
  },

  // Contact operations
  contact: {
    findFirst: async (where: any) => {
      for (const contact of mockData.contacts.values()) {
        if (where.OR) {
          for (const condition of where.OR) {
            if (condition.phone && contact.phone === condition.phone)
              return contact;
            if (condition.email && contact.email === condition.email)
              return contact;
          }
        }
      }
      return null;
    },
    findMany: async (options: any) => {
      const contacts = Array.from(mockData.contacts.values());
      if (options?.where?.teamId) {
        return contacts.filter((c) => c.teamId === options.where.teamId);
      }
      return contacts;
    },
    create: async (data: any) => {
      const contact: Contact = {
        id: generateId(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockData.contacts.set(contact.id, contact);
      return contact;
    },
    update: async (where: any, data: any) => {
      const contact = mockData.contacts.get(where.id);
      if (!contact) return null;
      const updated = { ...contact, ...data, updatedAt: new Date() };
      mockData.contacts.set(contact.id, updated);
      return updated;
    },
    delete: async (where: any) => {
      return mockData.contacts.delete(where.id);
    },
  },

  // Thread operations
  thread: {
    findUnique: async (where: any) => {
      if (where.contactId_channel) {
        for (const thread of mockData.threads.values()) {
          if (
            thread.contactId === where.contactId_channel.contactId &&
            thread.channel === where.contactId_channel.channel
          ) {
            return thread;
          }
        }
      }
      return null;
    },
    findMany: async (options: any) => {
      const threads = Array.from(mockData.threads.values());
      if (options?.where?.teamId) {
        return threads.filter((t) => t.teamId === options.where.teamId);
      }
      return threads;
    },
    create: async (data: any) => {
      const thread: Thread = {
        id: generateId(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockData.threads.set(thread.id, thread);
      return thread;
    },
    update: async (where: any, data: any) => {
      const thread = mockData.threads.get(where.id);
      if (!thread) return null;
      const updated = { ...thread, ...data, updatedAt: new Date() };
      mockData.threads.set(thread.id, updated);
      return updated;
    },
  },

  // Message operations
  message: {
    findMany: async (options: any) => {
      const messages = Array.from(mockData.messages.values());
      if (options?.where?.threadId) {
        return messages
          .filter((m) => m.threadId === options.where.threadId)
          .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
      }
      return messages.sort(
        (a, b) => a.createdAt.getTime() - b.createdAt.getTime()
      );
    },
    create: async (data: any) => {
      const message: Message = {
        id: generateId(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockData.messages.set(message.id, message);
      return message;
    },
    update: async (where: any, data: any) => {
      const message = mockData.messages.get(where.id);
      if (!message) return null;
      const updated = { ...message, ...data, updatedAt: new Date() };
      mockData.messages.set(message.id, updated);
      return updated;
    },
  },

  // Note operations
  note: {
    findMany: async (options: any) => {
      const notes = Array.from(mockData.notes.values());
      if (options?.where?.threadId) {
        return notes.filter((n) => n.threadId === options.where.threadId);
      }
      return notes;
    },
    create: async (data: any) => {
      const note: Note = {
        id: generateId(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockData.notes.set(note.id, note);
      return note;
    },
  },

  // Authentication operations
  auth: {
    signup: async (email: string, password: string, name: string) => {
      // Check if user already exists
      const existingUser = Array.from(mockData.users.values()).find(
        (u) => u.email === email
      );
      if (existingUser) {
        throw new Error("User already exists");
      }

      const userId = generateId();
      const teamId = generateId();

      // Create user
      const user: User = {
        id: userId,
        email,
        name,
        teamId,
        createdAt: new Date(),
      };
      mockData.users.set(userId, user);

      // Create team
      mockData.teams.set(teamId, {
        id: teamId,
        name: `${name}'s Team`,
        ownerId: userId,
        createdAt: new Date(),
      });

      // Store password
      mockData.passwords.set(userId, hashPassword(password));

      // Create session
      const sessionToken = generateSessionToken();
      const session: AuthSession = {
        userId,
        email,
        name,
        teamId,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      };
      mockData.authSessions.set(sessionToken, session);

      return { user, sessionToken };
    },

    signin: async (email: string, password: string) => {
      const user = Array.from(mockData.users.values()).find(
        (u) => u.email === email
      );
      if (!user) {
        throw new Error("User not found");
      }

      const storedPassword = mockData.passwords.get(user.id);
      if (!storedPassword || !verifyPassword(password, storedPassword)) {
        throw new Error("Invalid password");
      }

      // Create session
      const sessionToken = generateSessionToken();
      const session: AuthSession = {
        userId: user.id,
        email: user.email,
        name: user.name || "",
        teamId: user.teamId || "",
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      };
      mockData.authSessions.set(sessionToken, session);

      return { user, sessionToken };
    },

    getSession: async (sessionToken: string) => {
      const session = mockData.authSessions.get(sessionToken);
      if (!session) return null;

      // Check if session has expired
      if (new Date() > session.expiresAt) {
        mockData.authSessions.delete(sessionToken);
        return null;
      }

      return session;
    },

    logout: async (sessionToken: string) => {
      mockData.authSessions.delete(sessionToken);
    },
  },
};
