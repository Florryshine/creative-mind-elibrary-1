import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Edit2, Trash2, Save, X, LogOut, Upload, BookOpen, FolderOpen, ChevronDown, ChevronUp } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { CATEGORIES as DEFAULT_CATEGORIES, CATEGORY_PRICE } from '../data/categories'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [expandedCat, setExpandedCat] = useState(null)
  const [editingCat, setEditingCat] = useState(null)
  const [editingBook, setEditingBook] = useState(null)
  const [showNewCat, setShowNewCat] = useState(false)
  const [showNewBook, setShowNewBook] = useState(null)
  const [toast, setToast] = useState('')
  const [loading, setLoading] = useState(false)

  // Auth guard
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate('/admin')
    })
  }, [])

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/admin')
  }

  // ── Category CRUD ──────────────────────────────────────
  function saveCategory(updated) {
    setCategories(prev => prev.map(c => c.id === updated.id ? updated : c))
    setEditingCat(null)
    showToast('Category updated!')
  }

  function addCategory(newCat) {
    const id = Math.max(...categories.map(c => c.id)) + 1
    setCategories(prev => [...prev, { ...newCat, id, books: [], emoji: newCat.emoji || '📚', color: '#1a1a2e', accent: '#e94560' }])
    setShowNewCat(false)
    showToast('Category added!')
  }

  function deleteCategory(id) {
    if (!confirm('Delete this category and all its books?')) return
    setCategories(prev => prev.filter(c => c.id !== id))
    showToast('Category deleted.')
  }

  // ── Book CRUD ──────────────────────────────────────────
  function saveBook(catId, updatedBook) {
    setCategories(prev => prev.map(c => c.id === catId
      ? { ...c, books: c.books.map(b => b.id === updatedBook.id ? updatedBook : b) }
      : c
    ))
    setEditingBook(null)
    showToast('Book updated!')
  }

  function addBook(catId, newBook) {
    const cat = categories.find(c => c.id === catId)
    const id = cat.books.length > 0 ? Math.max(...cat.books.map(b => b.id)) + 1 : catId * 100 + 1
    setCategories(prev => prev.map(c => c.id === catId
      ? { ...c, books: [...c.books, { ...newBook, id, cover: null }] }
      : c
    ))
    setShowNewBook(null)
    showToast('Book added!')
  }

  function deleteBook(catId, bookId) {
    if (!confirm('Delete this book?')) return
    setCategories(prev => prev.map(c => c.id === catId
      ? { ...c, books: c.books.filter(b => b.id !== bookId) }
      : c
    ))
    showToast('Book deleted.')
  }

  function handleCoverUpload(catId, bookId, file) {
    if (!file) return
    const url = URL.createObjectURL(file)
    setCategories(prev => prev.map(c => c.id === catId
      ? { ...c, books: c.books.map(b => b.id === bookId ? { ...b, cover: url } : b) }
      : c
    ))
    showToast('Cover updated!')
  }

  return (
    <main style={{ padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: 4 }}>Admin Dashboard</h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Manage categories and books</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-gold" onClick={() => setShowNewCat(true)}>
              <Plus size={16} /> Add Category
            </button>
            <button className="btn btn-outline" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 36 }}>
          {[
            { label: 'Total Categories', value: categories.length, icon: FolderOpen },
            { label: 'Total Books', value: categories.reduce((a, c) => a + c.books.length, 0), icon: BookOpen },
            { label: 'Price Per Category', value: `₦${CATEGORY_PRICE.toLocaleString()}`, icon: null },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} style={{ background: 'var(--card-bg)', border: '1px solid #2a2a4a', borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--gold)', marginBottom: 4 }}>{value}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Categories List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {categories.map(cat => (
            <div key={cat.id} style={{ background: 'var(--card-bg)', border: '1px solid #2a2a4a', borderRadius: 12, overflow: 'hidden' }}>
              {/* Category Row */}
              <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1.4rem' }}>{cat.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{cat.name}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{cat.books.length} books</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => setShowNewBook(cat.id)}>
                    <Plus size={13} /> Book
                  </button>
                  <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => setEditingCat({ ...cat })}>
                    <Edit2 size={13} /> Edit
                  </button>
                  <button style={{ background: 'rgba(233,69,96,0.15)', border: '1px solid rgba(233,69,96,0.3)', color: 'var(--red)', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4 }}
                    onClick={() => deleteCategory(cat.id)}>
                    <Trash2 size={13} />
                  </button>
                  <button style={{ background: 'none', border: '1px solid #2a2a4a', color: 'var(--muted)', borderRadius: 8, padding: '6px 10px', cursor: 'pointer' }}
                    onClick={() => setExpandedCat(expandedCat === cat.id ? null : cat.id)}>
                    {expandedCat === cat.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>
              </div>

              {/* Books list (expanded) */}
              {expandedCat === cat.id && (
                <div style={{ borderTop: '1px solid #1a1a3a', padding: '12px 20px 16px' }}>
                  {cat.books.length === 0 && <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>No books yet.</p>}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {cat.books.map(book => (
                      <div key={book.id} style={{
                        background: '#0d0d1a', borderRadius: 8, padding: '10px 14px',
                        display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
                      }}>
                        {/* Cover */}
                        <div style={{ position: 'relative', flexShrink: 0 }}>
                          {book.cover
                            ? <img src={book.cover} alt="" style={{ width: 36, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                            : <div style={{ width: 36, height: 50, background: '#1a1a3a', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><BookOpen size={14} color="var(--muted)" /></div>
                          }
                          <label style={{ position: 'absolute', inset: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)', borderRadius: 4, opacity: 0, transition: 'opacity 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.opacity = 1}
                            onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                            <Upload size={12} color="white" />
                            <input type="file" accept="image/*" style={{ display: 'none' }}
                              onChange={e => handleCoverUpload(cat.id, book.id, e.target.files[0])} />
                          </label>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{book.title}</div>
                          <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{book.author}</div>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button style={{ background: 'none', border: '1px solid #2a2a4a', color: 'var(--muted)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }}
                            onClick={() => setEditingBook({ ...book, catId: cat.id })}>
                            <Edit2 size={12} />
                          </button>
                          <button style={{ background: 'none', border: '1px solid rgba(233,69,96,0.3)', color: 'var(--red)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }}
                            onClick={() => deleteBook(cat.id, book.id)}>
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Edit Category Modal */}
      {editingCat && (
        <CategoryModal
          cat={editingCat}
          onSave={saveCategory}
          onClose={() => setEditingCat(null)}
        />
      )}

      {/* New Category Modal */}
      {showNewCat && (
        <CategoryModal
          cat={{ name: '', description: '', emoji: '📚', driveLink: '' }}
          isNew
          onSave={addCategory}
          onClose={() => setShowNewCat(false)}
        />
      )}

      {/* Edit Book Modal */}
      {editingBook && (
        <BookEditModal
          book={editingBook}
          onSave={b => saveBook(editingBook.catId, b)}
          onClose={() => setEditingBook(null)}
        />
      )}

      {/* New Book Modal */}
      {showNewBook && (
        <BookEditModal
          book={{ title: '', author: '', summary: '' }}
          isNew
          onSave={b => addBook(showNewBook, b)}
          onClose={() => setShowNewBook(null)}
        />
      )}

      {toast && <div className="toast">✅ {toast}</div>}
    </main>
  )
}

function CategoryModal({ cat, isNew, onSave, onClose }) {
  const [form, setForm] = useState({ ...cat })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ padding: 28 }}>
        <button className="modal-close" onClick={onClose}><X size={18} /></button>
        <h2 style={{ fontSize: '1.2rem', marginBottom: 20 }}>{isNew ? 'Add New Category' : 'Edit Category'}</h2>

        <div className="form-group">
          <label>Emoji</label>
          <input value={form.emoji} onChange={e => set('emoji', e.target.value)} placeholder="📚" />
        </div>
        <div className="form-group">
          <label>Category Name</label>
          <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Business and Entrepreneurship" />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3} placeholder="Short description..." />
        </div>
        <div className="form-group">
          <label>Google Drive Link</label>
          <input value={form.driveLink} onChange={e => set('driveLink', e.target.value)} placeholder="https://drive.google.com/drive/folders/..." />
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
          <button className="btn btn-outline" onClick={onClose} style={{ padding: '9px 18px' }}>Cancel</button>
          <button className="btn btn-gold" onClick={() => onSave(form)} style={{ padding: '9px 18px' }}>
            <Save size={14} /> Save
          </button>
        </div>
      </div>
    </div>
  )
}

function BookEditModal({ book, isNew, onSave, onClose }) {
  const [form, setForm] = useState({ ...book })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ padding: 28 }}>
        <button className="modal-close" onClick={onClose}><X size={18} /></button>
        <h2 style={{ fontSize: '1.2rem', marginBottom: 20 }}>{isNew ? 'Add New Book' : 'Edit Book'}</h2>

        <div className="form-group">
          <label>Book Title</label>
          <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Atomic Habits" />
        </div>
        <div className="form-group">
          <label>Author</label>
          <input value={form.author} onChange={e => set('author', e.target.value)} placeholder="e.g. James Clear" />
        </div>
        <div className="form-group">
          <label>Summary</label>
          <textarea value={form.summary} onChange={e => set('summary', e.target.value)} rows={4} placeholder="Short description of the book and author..." />
        </div>
        <div className="form-group">
          <label>Cover Image URL (optional)</label>
          <input value={form.cover || ''} onChange={e => set('cover', e.target.value)} placeholder="https://..." />
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
          <button className="btn btn-outline" onClick={onClose} style={{ padding: '9px 18px' }}>Cancel</button>
          <button className="btn btn-gold" onClick={() => onSave(form)} style={{ padding: '9px 18px' }}>
            <Save size={14} /> Save
          </button>
        </div>
      </div>
    </div>
  )
}
