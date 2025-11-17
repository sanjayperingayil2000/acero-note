import { NextRequest, NextResponse } from 'next/server'
import { getNotes, createNote, seedNote } from '../../../lib/notes'

export async function GET() {
  try {
    const notes = await getNotes()
    
    if (notes.length === 0) {
      await seedNote()
      const updatedNotes = await getNotes()
      return NextResponse.json(updatedNotes)
    }
    
    return NextResponse.json(notes)
  } catch (error) {
    console.error('Error fetching notes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch notes' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description } = body

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return NextResponse.json(
        { error: 'Title is required and cannot be empty' },
        { status: 400 }
      )
    }

    if (!description || typeof description !== 'string' || description.trim().length === 0) {
      return NextResponse.json(
        { error: 'Description is required and cannot be empty' },
        { status: 400 }
      )
    }

    const note = await createNote(title.trim(), description.trim())
    return NextResponse.json(note, { status: 201 })
  } catch (error) {
    console.error('Error creating note:', error)
    return NextResponse.json(
      { error: 'Failed to create note' },
      { status: 500 }
    )
  }
}

