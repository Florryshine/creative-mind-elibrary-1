import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, BookOpen, Star, Users, Library } from 'lucide-react'
import { CATEGORIES, CATEGORY_PRICE } from '../data/categories'

export default function Home() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const filtered = CATEGORIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0d0d1a 0%, #1a1a2e 50%, #0f1128 100%)',
        padding: '80px 0 60px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative orbs */}
        <div style={{
          position: 'absolute', top: -80, right: -80,
          width: 300, height: 300,
          background: 'radial-gradient(circle, rgba(249,199,79,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, left: -60,
          width: 240, height: 240,
          background: 'radial-gradient(circle, rgba(233,69,96,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />

        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(249,199,79,0.1)',
            border: '1px solid rgba(249,199,79,0.3)',
            padding: '6px 16px', borderRadius: 999,
            fontSize: '0.8rem', color: 'var(--gold)',
            fontWeight: 600, letterSpacing: '0.05em',
            textTransform: 'uppercase', marginBottom: 24,
          }}>
            <Star size={12} fill="currentColor" />
            700+ Books Across 20 Categories
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: 20, color: 'var(--text)' }}>
            Your Digital Library of<br />
            <span style={{ color: 'var(--gold)' }}>Knowledge & Success</span>
          </h1>

          <p style={{ color: 'var(--muted)', fontSize: '1.1rem', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Access world-class books on business, finance, self-development, health and more.
            Each category unlocked for just <strong style={{ color: 'var(--gold)' }}>₦{CATEGORY_PRICE.toLocaleString()}</strong>.
          </p>

          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
            {[
              { icon: Library, label: '20 Categories' },
              { icon: BookOpen, label: '700+ Books' },
              { icon: Users, label: 'Instant Access' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--muted)', fontSize: '0.9rem' }}>
                <Icon size={16} color="var(--gold)" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div style={{ position: 'relative', maxWidth: 480, margin: '0 auto' }}>
            <Search size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                paddingLeft: 48,
                fontSize: '1rem',
                height: 52,
                border: '1px solid #2a2a4a',
                borderRadius: 12,
                background: 'rgba(13,13,26,0.8)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" style={{ padding: '64px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', marginBottom: 12 }}>Browse Categories</h2>
            <p style={{ color: 'var(--muted)' }}>
              {search ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${search}"` : 'Choose a category to explore its books'}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--muted)' }}>
              <Search size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
              <p>No categories match your search.</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 24,
            }}>
              {filtered.map(cat => (
                <div
                  key={cat.id}
                  onClick={() => navigate(`/category/${cat.id}`)}
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid #1a1a3a',
                    borderRadius: 'var(--radius)',
                    padding: 24,
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.borderColor = cat.accent
                    e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3)`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.borderColor = '#1a1a3a'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div style={{
                    position: 'absolute', top: 0, right: 0,
                    width: 120, height: 120,
                    background: `radial-gradient(circle, ${cat.accent}18 0%, transparent 70%)`,
                    borderRadius: '0 14px 0 0',
                  }} />

                  <div style={{ fontSize: '2.2rem', marginBottom: 12 }}>{cat.emoji}</div>

                  <h3 style={{ fontSize: '1rem', fontFamily: 'Playfair Display', marginBottom: 8, lineHeight: 1.3 }}>
                    {cat.name}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.83rem', lineHeight: 1.5, marginBottom: 16 }}>
                    {cat.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                      <BookOpen size={12} style={{ display: 'inline', marginRight: 4 }} />
                      {cat.books.length}+ books
                    </span>
                    <span style={{
                      background: cat.accent + '22',
                      color: cat.accent,
                      padding: '4px 12px',
                      borderRadius: 999,
                      fontSize: '0.8rem',
                      fontWeight: 700,
                    }}>
                      ₦{CATEGORY_PRICE.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
