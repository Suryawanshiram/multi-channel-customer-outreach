import { PrismaClient } from "@prisma/client"
import { mockDb } from "./mock-db"

const globalForPrisma = global as unknown as { prisma: PrismaClient | undefined }

export const prisma = process.env.NODE_ENV === "preview" ? mockDb : globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "preview") {
  globalForPrisma.prisma = prisma
}
