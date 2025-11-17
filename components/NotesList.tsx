'use client'

import { useState, useEffect } from 'react'

interface Note {
  id: string
  title: string
  description: string
  createdAt: string
}

export default function NotesList() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchNotes = async () => {
    setLoading(true)
    setError('')
    
    try {
      const response = await fetch('/api/notes')
      
      if (!response.ok) {
        throw new Error('Failed to fetch notes')
      }
      
      const data = await response.json()
      setNotes(data)
    } catch (err) {
      setError('Failed to load notes. Please refresh the page.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotes()

    const handleRefresh = () => {
      fetchNotes()
    }

    window.addEventListener('notes:refresh', handleRefresh)

    return () => {
      window.removeEventListener('notes:refresh', handleRefresh)
    }
  }, [])

  if (loading) {
    return <div style={styles.loading}>Loading notes...</div>
  }

  if (error) {
    return <div style={styles.error}>{error}</div>
  }

  if (notes.length === 0) {
    return <div style={styles.empty}>No notes yet. Create your first note above!</div>
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Your Notes</h2>
      <div style={styles.list}>
        {notes.map((note) => (
          <div key={note.id} style={styles.note}>
            <h3 style={styles.noteTitle}>{note.title}</h3>
            <p style={styles.noteDescription}>{note.description}</p>
            <div style={styles.noteDate}>
              {new Date(note.createdAt).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '1.5rem',
  },
  list: {
    display: 'grid',
    gap: '1rem',
  },
  note: {
    padding: '1.5rem',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: '#fff',
    transition: 'box-shadow 0.2s',
  },
  noteTitle: {
    marginTop: 0,
    marginBottom: '0.75rem',
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#333',
  },
  noteDescription: {
    marginTop: 0,
    marginBottom: '0.75rem',
    color: '#666',
    lineHeight: '1.6',
    whiteSpace: 'pre-wrap',
  },
  noteDate: {
    fontSize: '0.85rem',
    color: '#999',
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    color: '#666',
  },
  error: {
    padding: '1rem',
    backgroundColor: '#fee',
    color: '#c33',
    borderRadius: '4px',
    textAlign: 'center',
  },
  empty: {
    textAlign: 'center',
    padding: '2rem',
    color: '#999',
    fontStyle: 'italic',
  },
}

