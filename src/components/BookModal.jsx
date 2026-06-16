import { X, BookOpen, User } from 'lucide-react'

export default function BookModal({ book, onClose }) {
  if (!book) return null

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ padding: 32 }}>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>

        <div style={{ display: 'flex', gap: 20, marginBottom: 24, alignItems: 'flex-start' }}>
          {book.cover ? (
            <img src={book.cover} alt={book.title}
              style={{ width: 100, height: 140, objectFit: 'cover', borderRadius: 8, flexShrink: 0, border: '2px solid #2a2a4a' }} />
          ) : (
            <div style={{
              width: 100, height: 140, borderRadius: 8, flexShrink: 0,
              background: 'linear-gradient(135deg, #1a1a3a, #2a2a5a)',
              border: '2px solid #2a2a4a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <BookOpen size={32} color="var(--gold)" />
            </div>
          )}
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: 8, color: 'var(--text)' }}>{book.title}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold)', fontSize: '0.9rem' }}>
              <User size={14} />
              <span>{book.author}</span>
            </div>
          </div>
        </div>

        <div style={{
          background: '#0d0d1a',
          borderRadius: 10,
          padding: 20,
          border: '1px solid #2a2a4a',
        }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
            About This Book
          </div>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>{book.summary}</p>
        </div>

        <div style={{ marginTop: 20, padding: '12px 16px', background: '#0a0a18', borderRadius: 8, border: '1px solid #1a1a3a', fontSize: '0.82rem', color: 'var(--muted)' }}>
          💡 Purchase access to the full category to read & download this book.
        </div>
      </div>
    </div>
  )
}
