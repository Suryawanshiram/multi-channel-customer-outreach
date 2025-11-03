"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, Phone, Calendar, MessageCircle, Clock } from "lucide-react"

interface Contact {
  id: string
  name: string
  email?: string
  phone?: string
  lastMessageAt?: Date
  createdAt: Date
}

interface Message {
  id: string
  content: string
  senderId: string
  channel: string
  status: string
  createdAt: Date
}

interface ContactProfileModalProps {
  contact: Contact | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ContactProfileModal({ contact, open, onOpenChange }: ContactProfileModalProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!contact || !open) return

    const fetchMessages = async () => {
      setLoading(true)
      try {
        // Fetch all threads for this contact
        const threadsRes = await fetch(`/api/threads?contactId=${contact.id}`)
        const threads = await threadsRes.json()

        // Fetch all messages for each thread
        const allMessages: Message[] = []
        for (const thread of threads) {
          const messagesRes = await fetch(`/api/threads/${thread.id}/messages`)
          if (messagesRes.ok) {
            const threadMessages = await messagesRes.json()
            allMessages.push(...threadMessages)
          }
        }

        setMessages(allMessages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
      } catch (error) {
        console.error("Error fetching messages:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchMessages()
  }, [contact, open])

  if (!contact) return null

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Contact Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Contact Info */}
          <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="text-lg">{contact.name[0]?.toUpperCase()}</AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground">{contact.name}</h2>

              <div className="grid grid-cols-2 gap-3 mt-4">
                {contact.email && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span>{contact.email}</span>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>{contact.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Added {formatDate(contact.createdAt)}</span>
                </div>
                {contact.lastMessageAt && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MessageCircle className="w-4 h-4" />
                    <span>Last message {formatDate(contact.lastMessageAt)}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                <Button>Send Message</Button>
                <Button variant="outline">Edit Contact</Button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="history" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="history">Message History</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>

            {/* Message History */}
            <TabsContent value="history" className="space-y-3">
              {loading ? (
                <p className="text-center py-8 text-muted-foreground">Loading messages...</p>
              ) : messages.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">No messages yet</p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {messages.map((message) => (
                    <Card key={message.id} className="p-3">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {message.channel}
                          </Badge>
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              message.status === "SENT"
                                ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                                : "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
                            }`}
                          >
                            {message.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>
                            {formatDate(message.createdAt)} {formatTime(message.createdAt)}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-foreground break-words">{message.content}</p>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Details */}
            <TabsContent value="details" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground font-medium mb-1">Contact ID</p>
                  <p className="text-sm font-mono">{contact.id}</p>
                </Card>

                <Card className="p-4">
                  <p className="text-xs text-muted-foreground font-medium mb-1">Created</p>
                  <p className="text-sm">{formatDate(contact.createdAt)}</p>
                </Card>

                <Card className="p-4">
                  <p className="text-xs text-muted-foreground font-medium mb-1">Total Messages</p>
                  <p className="text-sm font-bold">{messages.length}</p>
                </Card>

                <Card className="p-4">
                  <p className="text-xs text-muted-foreground font-medium mb-1">Last Active</p>
                  <p className="text-sm">{contact.lastMessageAt ? formatDate(contact.lastMessageAt) : "Never"}</p>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}
