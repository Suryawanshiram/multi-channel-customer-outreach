"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sidebar } from "@/components/inbox/sidebar"
import { ContactList } from "@/components/inbox/contact-list"
import { ThreadManager } from "@/components/inbox/thread-manager"
import { ThreadView } from "@/components/inbox/thread-view"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Contact {
  id: string
  name: string
  email?: string
  phone?: string
  avatar?: string
  lastMessageAt?: Date
  threads: Array<{ id: string }>
}

interface Thread {
  id: string
  contactId: string
  contactName: string
  channel: string
  subject?: string
  status: string
  messages: Array<any>
  assignedTo?: string
  updatedAt: Date
}

export function EnhancedInbox() {
  const [selectedThreadId, setSelectedThreadId] = useState<string>()
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [threads, setThreads] = useState<Thread[]>([])
  const [showNewContactDialog, setShowNewContactDialog] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!selectedContact) return

    const fetchThreads = async () => {
      try {
        const response = await fetch(`/api/threads?contactId=${selectedContact.id}`)
        if (!response.ok) throw new Error("Failed to fetch threads")
        const data = await response.json()
        setThreads(data)

        // Select first thread if available
        if (data.length > 0) {
          setSelectedThreadId(data[0].id)
        }
      } catch (error) {
        console.error("Error fetching threads:", error)
      }
    }

    fetchThreads()
  }, [selectedContact])

  const handleCreateContact = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || (!formData.email && !formData.phone)) {
      alert("Please enter name and either email or phone")
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          teamId: "team-1", // Replace with actual team ID
        }),
      })

      if (!response.ok) throw new Error("Failed to create contact")

      setShowNewContactDialog(false)
      setFormData({ name: "", email: "", phone: "" })
      // Refresh contacts list would happen via callback
    } catch (error) {
      console.error("Error creating contact:", error)
      alert("Failed to create contact")
    } finally {
      setLoading(false)
    }
  }

  const selectedThread = threads.find((t) => t.id === selectedThreadId)
  const selectedThreadContact = selectedContact?.name

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar teamName="Unified Inbox" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden pt-16 md:pt-0">
        {/* Tabs */}
        <Tabs defaultValue="threads" className="flex flex-col flex-1">
          <TabsList className="w-full rounded-none border-b border-border bg-transparent">
            <TabsTrigger value="threads" className="rounded-none">
              Threads
            </TabsTrigger>
            <TabsTrigger value="contacts" className="rounded-none">
              Contacts
            </TabsTrigger>
          </TabsList>

          {/* Threads Tab */}
          <TabsContent value="threads" className="flex-1 flex gap-0 overflow-hidden">
            <div className="w-full md:w-80 border-r border-border flex-shrink-0 overflow-hidden">
              <ThreadManager
                threads={threads}
                selectedThreadId={selectedThreadId}
                onSelectThread={setSelectedThreadId}
              />
            </div>

            {/* Thread View */}
            <div className="flex-1 hidden md:flex flex-col overflow-hidden">
              {selectedThread && (
                <ThreadView
                  threadId={selectedThreadId}
                  contactName={selectedThreadContact}
                  channel={selectedThread.channel}
                  onThreadUpdate={() => {
                    // Refresh threads
                    if (selectedContact) {
                      fetch(`/api/threads?contactId=${selectedContact.id}`)
                        .then((r) => r.json())
                        .then(setThreads)
                    }
                  }}
                />
              )}
            </div>

            {/* Notes/Details Panel - Hidden on Mobile */}
            <div className="w-80 border-l border-border hidden lg:flex flex-col bg-muted/50">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-sm">Thread Details</h3>
              </div>
              <div className="flex-1 p-4 space-y-4">
                {selectedThread && (
                  <>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Status</p>
                      <p className="text-sm font-semibold">{selectedThread.status}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Channel</p>
                      <p className="text-sm font-semibold">{selectedThread.channel}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Messages</p>
                      <p className="text-sm font-semibold">{selectedThread.messages.length}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Contacts Tab */}
          <TabsContent value="contacts" className="flex-1 flex gap-0 overflow-hidden">
            <div className="w-full md:w-80 border-r border-border flex-shrink-0 overflow-hidden">
              <ContactList onSelectContact={setSelectedContact} onCreateContact={() => setShowNewContactDialog(true)} />
            </div>

            {/* Contact Details */}
            <div className="flex-1 p-4 md:p-6 overflow-auto">
              {selectedContact ? (
                <div>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-foreground">{selectedContact.name}</h2>
                    <p className="text-muted-foreground">{selectedContact.email || selectedContact.phone}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4">
                      <p className="text-xs text-muted-foreground font-medium mb-1">Email</p>
                      <p className="text-sm font-semibold">{selectedContact.email || "N/A"}</p>
                    </Card>
                    <Card className="p-4">
                      <p className="text-xs text-muted-foreground font-medium mb-1">Phone</p>
                      <p className="text-sm font-semibold">{selectedContact.phone || "N/A"}</p>
                    </Card>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold mb-3">Threads</h3>
                    <div className="space-y-2">
                      {threads.map((thread) => (
                        <Card
                          key={thread.id}
                          className="p-3 cursor-pointer hover:bg-muted transition-colors"
                          onClick={() => {
                            setSelectedThreadId(thread.id)
                            // Switch to threads tab
                            const tabsContent = document.querySelector('[value="threads"]')
                            tabsContent?.click()
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{thread.channel}</span>
                            <span className="text-xs text-muted-foreground">{thread.messages.length} messages</span>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <p>Select a contact to view details</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* New Contact Dialog */}
      <Dialog open={showNewContactDialog} onOpenChange={setShowNewContactDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Contact</DialogTitle>
            <DialogDescription>Add a new contact to your unified inbox</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateContact} className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Contact name"
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowNewContactDialog(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Contact"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
