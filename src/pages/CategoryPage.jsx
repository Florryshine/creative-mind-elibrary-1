import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, BookOpen, ShoppingCart, User } from 'lucide-react'
import { CATEGORIES, CATEGORY_PRICE } from '../data/categories'
import BookModal from '../components/BookModal'
import PaymentModal from '../components/PaymentModal'
import AccessModal from '../components/AccessModal'

export default function CategoryPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedBook, setSelectedBook] = useState(null)
  const [showPayment, setShowPayment] = useState(false)
  const [accessData, setAccessData] = useState(null)

  const category = CATEGORIES.find(c => c.id === Number(id))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!category) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h2>Category not found</h2>
      <button className="btn btn-gold" onClick={() => navigate('/')} style={{ marginTop: 20 }}>
        <ArrowLeft size={16} /> Go Home
      </button>
    </div>
  )

  async function handlePaymentSuccess(data) {
    setShowPayment(false)
    // Send email via backend/edge function
    try {
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email,
          name: data.name,
          categoryName: data.category.name,
          driveLink: data.category.driveLink,
        })
      })
    } catch (e) {
      console.log('Email send failed', e)
    }
    setAccessData(data)
  }

  return (
    <main style={{ padding: '40px 0 80px' }}>
      <div className="container">
        <button
          onClick={() => navigate('/')}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', marginBottom: 32, fontSize: '0.9rem', padding: 0, transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
        >
          <ArrowLeft size={16} /> Back to Categories
        </button>

        {/* Header */}
        <div style={{
          background: 'var(--card-bg)',
          border: `1px solid ${category.accent}44`,
          borderRadius: 'var(--radius)',
          padding: '36px 40px',
          marginBottom: 40,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -40, right: -40,
            width: 200, height: 200,
            background: `radial-gradient(circle, ${category.accent}18 0%, transparent 70%)`,
            borderRadius: '50%',
          }} />
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>{category.emoji}</div>
          <h1 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 12 }}>{category.name}</h1>
          <p style={{ color: 'var(--muted)', marginBottom: 24, maxWidth: 500, lineHeight: 1.6 }}>{category.description}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
              <BookOpen size={14} style={{ display: 'inline', marginRight: 6 }} />
              {category.books.length}+ books included
            </span>
            <button className="btn btn-gold" onClick={() => setShowPayment(true)}>
              <ShoppingCart size={16} />
              Get Full Access — ₦{CATEGORY_PRICE.toLocaleString()}
            </button>
          </div>
        </div>

        {/* Books Grid */}
        <h2 style={{ fontSize: '1.3rem', marginBottom: 24, color: 'var(--muted)', fontFamily: 'Inter', fontWeight: 600 }}>
          Books in this category
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: 20,
        }}>
          {category.books.map(book => (
            <div
              key={book.id}
              onClick={() => setSelectedBook(book)}
              style={{
                background: 'var(--card-bg)',
                border: '1px solid #1a1a3a',
                borderRadius: 10,
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.borderColor = category.accent
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = '#1a1a3a'
              }}
            >
              {book.cover ? (
                <img src={book.cover} alt={book.title}
                  style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />
              ) : (
                <div style={{
                  width: '100%', height: 200,
                  background: `linear-gradient(135deg, ${category.color}, ${category.accent}33)`,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  padding: 16, gap: 8,
                }}>
                  <BookOpen size={28} color={category.accent} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'center', lineHeight: 1.3 }}>
                    {book.title}
                  </span>
                </div>
              )}
              <div style={{ padding: '12px 14px' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, lineHeight: 1.3, marginBottom: 4, color: 'var(--text)' }}>
                  {book.title}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--muted)', fontSize: '0.75rem' }}>
                  <User size={11} />
                  <span>{book.author}</span>
                </div>
              </div>
            </div>
          ))}

          {/* "More books" teaser card */}
          <div style={{
            background: `linear-gradient(135deg, ${category.color}, ${category.accent}22)`,
            border: `1px dashed ${category.accent}55`,
            borderRadius: 10,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            minHeight: 260, padding: 20, textAlign: 'center',
            cursor: 'pointer',
          }} onClick={() => setShowPayment(true)}>
            <span style={{ fontSize: '2rem', marginBottom: 8 }}>📖</span>
            <span style={{ color: category.accent, fontWeight: 700, fontSize: '0.9rem' }}>
              Many More Books
            </span>
            <span style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: 6 }}>
              Unlock all with one payment
            </span>
          </div>
        </div>

        {/* CTA Banner */}
        <div style={{
          marginTop: 48,
          background: `linear-gradient(135deg, ${category.color}, #1a1a2e)`,
          border: `1px solid ${category.accent}44`,
          borderRadius: 'var(--radius)',
          padding: '32px 36px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 20,
        }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: 6 }}>Ready to dive in?</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
              Get instant access to all books in this category for only ₦{CATEGORY_PRICE.toLocaleString()}.
            </p>
          </div>
          <button className="btn btn-gold" style={{ fontSize: '1rem', padding: '14px 28px' }} onClick={() => setShowPayment(true)}>
            <ShoppingCart size={18} />
            Unlock Category
          </button>
        </div>
      </div>

      {selectedBook && <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />}
      {showPayment && <PaymentModal category={category} onClose={() => setShowPayment(false)} onSuccess={handlePaymentSuccess} />}
      {accessData && <AccessModal data={accessData} onClose={() => setAccessData(null)} />}
    </main>
  )
}
