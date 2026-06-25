import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Edit2, Trash2, Save, X, LogOut, Upload, BookOpen, FolderOpen, ChevronDown, ChevronUp, Image, RefreshCw } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [expandedCat, setExpandedCat] = useState(null)
  const [editingCat, setEditingCat] = useState(null)
  const [editingBook, setEditingBook] = useState(null)
  const [showNewCat, setShowNewCat] = useState(false)
  const [showNewBook, setShowNewBook] = useState(null)
  const [toast, setToast] = useState('')
  const [toastType, setToastType] = useState('success')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate('/admin')
      else loadData()
    })
  }, [])

  async function loadData() {
    setLoading(true)
    const { data: cats } = await supabase.from('categories').select('*').order('id')
    const { data: books } = await supabase.from('books').select('*').order('id')
    if (cats) {
      const merged = cats.map(c => ({
        ...c,
        driveLink: c.drive_link,
        books: books ? books.filter(b => b.category_id === c.id).map(b => ({ ...b, cover: b.cover_url })) : []
      }))
      setCategories(merged)
    }
    setLoading(false)
  }

  function showToast(msg, type = 'success') {
    setToast(msg)
    setToastType(type)
    setTimeout(() => setToast(''), 3500)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/admin')
  }

  async function uploadCover(file) {
    const ext = file.name.split('.').pop()
    const fileName = `covers/${Date.now()}-${Math.random().toString(36).substr(2, 8)}.${ext}`
    const { error } = await supabase.storage.from('book-covers').upload(fileName, file, { cacheControl: '3600', upsert: false })
    if (error) throw error
    const { data: urlData } = supabase.storage.from('book-covers').getPublicUrl(fileName)
    return urlData.publicUrl
  }

  // ── Category CRUD ──────────────────────────────────────
  async function saveCategory(updated) {
    const { error } = await supabase.from('categories').update({
      name: updated.name,
      description: updated.description,
      emoji: updated.emoji,
      drive_link: updated.driveLink,
      color: updated.color,
      accent: updated.accent,
    }).eq('id', updated.id)
    if (error) { showToast('Failed to save category', 'error'); return }
    await loadData()
    setEditingCat(null)
    showToast('Category updated!')
  }

  async function addCategory(newCat) {
    const { error } = await supabase.from('categories').insert({
      name: newCat.name,
      description: newCat.description,
      emoji: newCat.emoji || '📚',
      drive_link: newCat.driveLink,
      color: '#1a1a2e',
      accent: '#e94560',
    })
    if (error) { showToast('Failed to add category', 'error'); return }
    await loadData()
    setShowNewCat(false)
    showToast('Category added!')
  }

  async function deleteCategory(id) {
    if (!confirm('Delete this category and all its books?')) return
    const { error } = await supabase.from('categories').delete().eq('id', id)
    if (error) { showToast('Failed to delete', 'error'); return }
    await loadData()
    showToast('Category deleted.')
  }

  // ── Book CRUD ──────────────────────────────────────────
  async function saveBook(catId, updatedBook) {
    const { error } = await supabase.from('books').update({
      title: updatedBook.title,
      author: updatedBook.author,
      summary: updatedBook.summary,
      cover_url: updatedBook.cover || null,
    }).eq('id', updatedBook.id)
    if (error) { showToast('Failed to save book', 'error'); return }
    await loadData()
    setEditingBook(null)
    showToast('Book updated!')
  }

  async function addBook(catId, newBook) {
    const { error } = await supabase.from('books').insert({
      category_id: catId,
      title: newBook.title,
      author: newBook.author,
      summary: newBook.summary,
      cover_url: newBook.cover || null,
    })
    if (error) { showToast('Failed to add book', 'error'); return }
    await loadData()
    setShowNewBook(null)
    showToast('Book added!')
  }

  async function deleteBook(bookId) {
    if (!confirm('Delete this book?')) return
    const { error } = await supabase.from('books').delete().eq('id', bookId)
    if (error) { showToast('Failed to delete', 'error'); return }
    await loadData()
    showToast('Book deleted.')
  }

  async function updateBookCover(bookId, coverUrl) {
    const { error } = await supabase.from('books').update({ cover_url: coverUrl }).eq('id', bookId)
    if (error) { showToast('Failed to update cover', 'error'); return }
    await loadData()
    showToast('Cover updated!')
  }

  if (loading) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div className="spinner" style={{ width: 40, height: 40 }} />
      <p style={{ color: 'var(--muted)' }}>Loading dashboard...</p>
    </div>
  )

  const totalBooks = categories.reduce((a, c) => a + c.books.length, 0)

  return (
    <main style={{ padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: 4 }}>Admin Dashboard</h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Manage categories and books — all saved to database</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-outline" onClick={loadData} style={{ padding: '9px 16px' }}>
              <RefreshCw size={15} /> Refresh
            </button>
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
            { label: 'Total Categories', value: categories.length },
            { label: 'Total Books', value: totalBooks },
            { label: 'Price Per Category', value: '₦1,000' },
          ].map(({ label, value }) => (
            <div key={label} style={{ background: 'var(--card-bg)', border: '1px solid #2a2a4a', borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--gold)', marginBottom: 4 }}>{value}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{label}</div>
            </div>
          ))}
        </div>

        {categories.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--card-bg)', borderRadius: 12, border: '1px dashed #2a2a4a' }}>
            <FolderOpen size={40} color="var(--muted)" style={{ marginBottom: 16, opacity: 0.5 }} />
            <p style={{ color: 'var(--muted)', marginBottom: 16 }}>No categories yet. Add your first one!</p>
            <button className="btn btn-gold" onClick={() => setShowNewCat(true)}>
              <Plus size={16} /> Add First Category
            </button>
          </div>
        )}

        {/* Categories List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {categories.map(cat => (
            <div key={cat.id} style={{ background: 'var(--card-bg)', border: '1px solid #2a2a4a', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1.4rem' }}>{cat.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{cat.name}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{cat.books.length} books saved</div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => setShowNewBook(cat.id)}>
                    <Plus size={13} /> Add Book
                  </button>
                  <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => setEditingCat({ ...cat })}>
                    <Edit2 size={13} /> Edit
                  </button>
                  <button style={{ background: 'rgba(233,69,96,0.15)', border: '1px solid rgba(233,69,96,0.3)', color: 'var(--red)', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    onClick={() => deleteCategory(cat.id)}>
                    <Trash2 size={13} />
                  </button>
                  <button style={{ background: 'none', border: '1px solid #2a2a4a', color: 'var(--muted)', borderRadius: 8, padding: '6px 10px', cursor: 'pointer' }}
                    onClick={() => setExpandedCat(expandedCat === cat.id ? null : cat.id)}>
                    {expandedCat === cat.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>
              </div>

              {expandedCat === cat.id && (
                <div style={{ borderTop: '1px solid #1a1a3a', padding: '12px 20px 16px' }}>
                  {cat.books.length === 0 && (
                    <p style={{ color: 'var(--muted)', fontSize: '0.85rem', padding: '8px 0' }}>
                      No books yet. Click "Add Book" above.
                    </p>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {cat.books.map(book => (
                      <BookRow
                        key={book.id}
                        book={book}
                        onEdit={() => setEditingBook({ ...book, catId: cat.id })}
                        onDelete={() => deleteBook(book.id)}
                        onCoverUpload={uploadCover}
                        onCoverSaved={(url) => updateBookCover(book.id, url)}
                        showToast={showToast}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {editingCat && <CategoryModal cat={editingCat} onSave={saveCategory} onClose={() => setEditingCat(null)} />}
      {showNewCat && <CategoryModal cat={{ name: '', description: '', emoji: '📚', driveLink: '', color: '#1a1a2e', accent: '#e94560' }} isNew onSave={addCategory} onClose={() => setShowNewCat(false)} />}
      {editingBook && <BookEditModal book={editingBook} onSave={b => saveBook(editingBook.catId, b)} onClose={() => setEditingBook(null)} uploadCover={uploadCover} showToast={showToast} />}
      {showNewBook && <BookEditModal book={{ title: '', author: '', summary: '', cover: null }} isNew onSave={b => addBook(showNewBook, b)} onClose={() => setShowNewBook(null)} uploadCover={uploadCover} showToast={showToast} />}

      {toast && (
        <div className="toast" style={{ borderColor: toastType === 'error' ? 'var(--red)' : 'var(--gold)' }}>
          {toastType === 'success' ? '✅' : '❌'} {toast}
        </div>
      )}
    </main>
  )
}

function BookRow({ book, onEdit, onDelete, onCoverUpload, onCoverSaved, showToast }) {
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()

  async function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { showToast('Max 5MB', 'error'); return }
    setUploading(true)
    try {
      const url = await onCoverUpload(file)
      await onCoverSaved(url)
    } catch { showToast('Upload failed', 'error') }
    finally { setUploading(false); e.target.value = '' }
  }

  return (
    <div style={{ background: '#0d0d1a', borderRadius: 8, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <div style={{ position: 'relative', flexShrink: 0, width: 40, height: 56 }}>
        {book.cover
          ? <img src={book.cover} alt="" style={{ width: 40, height: 56, objectFit: 'cover', borderRadius: 4 }} />
          : <div style={{ width: 40, height: 56, background: '#1a1a3a', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BookOpen size={16} color="var(--muted)" />
            </div>
        }
        <div onClick={() => fileRef.current.click()}
          style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', opacity: 0, transition: 'opacity 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.opacity = 1}
          onMouseLeave={e => e.currentTarget.style.opacity = 0}>
          {uploading ? <div style={{ width: 14, height: 14, border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> : <Upload size={14} color="white" />}
        </div>
        <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{book.title}</div>
        <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{book.author}</div>
      </div>

      <button onClick={() => fileRef.current.click()}
        style={{ background: 'rgba(249,199,79,0.1)', border: '1px solid rgba(249,199,79,0.3)', color: 'var(--gold)', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: 4 }}>
        <Image size={12} /> {uploading ? 'Uploading...' : 'Upload Cover'}
      </button>

      <div style={{ display: 'flex', gap: 6 }}>
        <button style={{ background: 'none', border: '1px solid #2a2a4a', color: 'var(--muted)', borderRadius: 6, padding: '5px 8px', cursor: 'pointer' }} onClick={onEdit}><Edit2 size={12} /></button>
        <button style={{ background: 'none', border: '1px solid rgba(233,69,96,0.3)', color: 'var(--red)', borderRadius: 6, padding: '5px 8px', cursor: 'pointer' }} onClick={onDelete}><Trash2 size={12} /></button>
      </div>
    </div>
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
        <div className="form-group"><label>Emoji</label><input value={form.emoji || ''} onChange={e => set('emoji', e.target.value)} placeholder="📚" /></div>
        <div className="form-group"><label>Category Name</label><input value={form.name || ''} onChange={e => set('name', e.target.value)} placeholder="e.g. Business and Entrepreneurship" /></div>
        <div className="form-group"><label>Description</label><textarea value={form.description || ''} onChange={e => set('description', e.target.value)} rows={3} placeholder="Short description..." /></div>
        <div className="form-group"><label>Google Drive Link</label><input value={form.driveLink || ''} onChange={e => set('driveLink', e.target.value)} placeholder="https://drive.google.com/drive/folders/..." /></div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
          <button className="btn btn-outline" onClick={onClose} style={{ padding: '9px 18px' }}>Cancel</button>
          <button className="btn btn-gold" onClick={() => onSave(form)} style={{ padding: '9px 18px' }}><Save size={14} /> Save</button>
        </div>
      </div>
    </div>
  )
}

function BookEditModal({ book, isNew, onSave, onClose, uploadCover, showToast }) {
  const [form, setForm] = useState({ ...book })
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(book.cover || null)
  const fileRef = useRef()
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  async function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { showToast('Max 5MB', 'error'); return }
    setPreview(URL.createObjectURL(file))
    setUploading(true)
    try {
      const url = await uploadCover(file)
      set('cover', url)
      setPreview(url)
      showToast('Cover uploaded!')
    } catch { showToast('Upload failed', 'error'); setPreview(book.cover || null) }
    finally { setUploading(false); e.target.value = '' }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ padding: 28 }}>
        <button className="modal-close" onClick={onClose}><X size={18} /></button>
        <h2 style={{ fontSize: '1.2rem', marginBottom: 20 }}>{isNew ? 'Add New Book' : 'Edit Book'}</h2>

        {/* Cover Upload */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 8 }}>Book Cover Image</label>
          <div onClick={() => fileRef.current.click()} style={{ border: `2px dashed ${preview ? '#2a2a4a' : 'rgba(249,199,79,0.4)'}`, borderRadius: 10, cursor: 'pointer', background: '#0d0d1a', overflow: 'hidden', position: 'relative', minHeight: preview ? 'auto' : 120, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = preview ? '#2a2a4a' : 'rgba(249,199,79,0.4)'}>
            {preview ? (
              <div style={{ position: 'relative', width: '100%' }}>
                <img src={preview} alt="preview" style={{ width: '100%', maxHeight: 180, objectFit: 'cover', display: 'block' }} />
                {uploading && <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner" /></div>}
                {!uploading && <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.5)'; e.currentTarget.querySelector('span').style.opacity = 1 }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0)'; e.currentTarget.querySelector('span').style.opacity = 0 }}><span style={{ opacity: 0, color: 'white', fontSize: '0.85rem', fontWeight: 600, transition: 'opacity 0.2s' }}>Click to change</span></div>}
              </div>
            ) : (
              <div style={{ padding: '24px 20px', textAlign: 'center' }}>
                {uploading ? <div className="spinner" style={{ margin: '0 auto 12px' }} /> : <Upload size={28} color="var(--gold)" style={{ marginBottom: 10 }} />}
                <div style={{ color: 'var(--text)', fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>{uploading ? 'Uploading...' : 'Click to upload cover'}</div>
                <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>JPG, PNG, WEBP · Max 5MB</div>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
        </div>

        <div className="form-group"><label>Book Title</label><input value={form.title || ''} onChange={e => set('title', e.target.value)} placeholder="e.g. Atomic Habits" /></div>
        <div className="form-group"><label>Author</label><input value={form.author || ''} onChange={e => set('author', e.target.value)} placeholder="e.g. James Clear" /></div>
        <div className="form-group"><label>Summary</label><textarea value={form.summary || ''} onChange={e => set('summary', e.target.value)} rows={4} placeholder="Short description of the book and author..." /></div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
          <button className="btn btn-outline" onClick={onClose} style={{ padding: '9px 18px' }}>Cancel</button>
          <button className="btn btn-gold" onClick={() => onSave(form)} style={{ padding: '9px 18px' }} disabled={uploading}><Save size={14} /> {uploading ? 'Please wait...' : 'Save Book'}</button>
        </div>
      </div>
    </div>
  )
}
