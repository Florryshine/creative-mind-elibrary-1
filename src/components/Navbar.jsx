import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BookOpen, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <nav style={{
      background: 'rgba(13,13,26,0.95)',
      borderBottom: '1px solid #1a1a3a',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            background: 'var(--gold)',
            borderRadius: 8,
            width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <BookOpen size={20} color="#0d0d1a" />
          </div>
          <div>
            <div style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', lineHeight: 1.1 }}>
              Creative Mind
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              E-Library
            </div>
          </div>
        </Link>

        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--text)'}
            onMouseLeave={e => e.target.style.color = 'var(--muted)'}
          >Home</Link>
          <Link to="/#categories" style={{ color: 'var(--muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--text)'}
            onMouseLeave={e => e.target.style.color = 'var(--muted)'}
          >Categories</Link>
          <button className="btn btn-gold" style={{ padding: '8px 18px', fontSize: '0.85rem' }}
            onClick={() => navigate('/admin')}>
            Admin
          </button>
        </div>
      </div>
    </nav>
  )
}
