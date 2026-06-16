import { BookOpen } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      background: '#080810',
      borderTop: '1px solid #1a1a3a',
      padding: '40px 0 24px',
      marginTop: 80,
    }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{
            background: 'var(--gold)',
            borderRadius: 8,
            width: 32, height: 32,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <BookOpen size={16} color="#0d0d1a" />
          </div>
          <span style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: '1.1rem' }}>
            Creative Mind E-Library
          </span>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: 24 }}>
          700+ books across 20 categories. Knowledge that transforms.
        </p>
        <div style={{ borderTop: '1px solid #1a1a3a', paddingTop: 20, color: 'var(--muted)', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span>© {new Date().getFullYear()} Creative Mind E-Library. All rights reserved.</span>
          <span>Powered by Paystack · Secure Payments</span>
        </div>
      </div>
    </footer>
  )
}
