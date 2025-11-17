import { getDb } from './mongodb'
import { ObjectId } from 'mongodb'

export interface Note {
  _id: ObjectId
  id: string
  title: string
  description: string
  createdAt: string
}

export async function getNotes(): Promise<Note[]> {
  const db = await getDb()
  const notes = await db.collection<Omit<Note, 'id'>>('notes')
    .find({})
    .sort({ createdAt: -1 })
    .toArray()
  
  return notes.map(note => ({
    ...note,
    id: note._id.toString()
  }))
}

export async function createNote(title: string, description: string): Promise<Note> {
  const db = await getDb()
  const now = new Date().toISOString()
  
  const result = await db.collection('notes').insertOne({
    title,
    description,
    createdAt: now
  })

  return {
    _id: result.insertedId,
    id: result.insertedId.toString(),
    title,
    description,
    createdAt: now
  }
}

export async function seedNote(): Promise<Note | null> {
  const db = await getDb()
  const count = await db.collection('notes').countDocuments()
  
  if (count === 0) {
    return createNote(
      'Welcome to Notes',
      'This is your first note. Create more notes using the form above!'
    )
  }
  
  return null
}

