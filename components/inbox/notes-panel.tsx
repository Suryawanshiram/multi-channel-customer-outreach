"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Lock, Globe, Plus, Trash2 } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface Note {
  id: string
  author: string
  content: string
  isPrivate: boolean
  createdAt: Date
  mentions: string[]
}

interface NotesPanelProps {
  notes: Note[]
  onAddNote: (content: string, isPrivate: boolean) => Promise<void>
  onDeleteNote: (id: string) => Promise<void>
}

export function NotesPanel({ notes, onAddNote, onDeleteNote }: NotesPanelProps) {
  const [content, setContent] = useState("")
  const [isPrivate, setIsPrivate] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleAddNote = async () => {
    if (!content.trim()) return
    setIsLoading(true)
    try {
      await onAddNote(content, isPrivate)
      setContent("")
      setIsPrivate(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-card border-l border-border">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-card-foreground">Notes & Details</h3>
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {notes.map((note) => (
          <div key={note.id} className="p-3 bg-muted rounded-lg space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 flex-1">
                <Avatar className="h-6 w-6 flex-shrink-0">
                  <AvatarFallback>{note.author[0]?.toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-muted-foreground">{note.author}</span>
              </div>
              {note.isPrivate ? (
                <Lock size={14} className="text-muted-foreground flex-shrink-0" />
              ) : (
                <Globe size={14} className="text-muted-foreground flex-shrink-0" />
              )}
            </div>
            <p className="text-sm text-card-foreground">{note.content}</p>
            <Button variant="ghost" size="sm" onClick={() => onDeleteNote(note.id)} className="h-7 w-7 p-0">
              <Trash2 size={14} />
            </Button>
          </div>
        ))}
      </div>

      {/* Add Note */}
      <div className="p-4 border-t border-border space-y-3">
        <Textarea
          placeholder="Add a note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="resize-none min-h-20 text-sm"
        />

        <div className="flex items-center gap-2">
          <Button
            variant={isPrivate ? "default" : "outline"}
            size="sm"
            onClick={() => setIsPrivate(!isPrivate)}
            className="flex-1 gap-2"
          >
            {isPrivate ? <Lock size={16} /> : <Globe size={16} />}
            {isPrivate ? "Private" : "Public"}
          </Button>

          <Button onClick={handleAddNote} disabled={!content.trim() || isLoading} size="sm" className="flex-1 gap-2">
            <Plus size={16} />
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}
