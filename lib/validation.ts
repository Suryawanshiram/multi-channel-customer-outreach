import { z } from "zod"

export const createContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().min(10, "Invalid phone number").optional().or(z.literal("")),
})

export const createThreadSchema = z.object({
  contactId: z.string().min(1, "Contact is required"),
  channel: z.enum(["SMS", "WHATSAPP", "EMAIL", "TWITTER", "FACEBOOK_MESSENGER"]),
  subject: z.string().optional(),
})

export const createMessageSchema = z.object({
  threadId: z.string().min(1, "Thread is required"),
  content: z.string().min(1, "Message cannot be empty"),
  channel: z.enum(["SMS", "WHATSAPP", "EMAIL", "TWITTER", "FACEBOOK_MESSENGER"]),
})

export const createNoteSchema = z.object({
  threadId: z.string().min(1, "Thread is required"),
  content: z.string().min(1, "Note cannot be empty"),
  isPrivate: z.boolean().default(false),
  mentions: z.array(z.string()).default([]),
})

export type CreateContactInput = z.infer<typeof createContactSchema>
export type CreateThreadInput = z.infer<typeof createThreadSchema>
export type CreateMessageInput = z.infer<typeof createMessageSchema>
export type CreateNoteInput = z.infer<typeof createNoteSchema>
