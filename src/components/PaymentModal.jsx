import { useState } from 'react'
import { X, Lock, Mail, User } from 'lucide-react'
import { CATEGORY_PRICE } from '../data/categories'

export default function PaymentModal({ category, onClose, onSuccess }) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const paystackKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_placeholder'

  function handlePay() {
    if (!email || !name) {
      setError('Please enter your name and email address.')
      return
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setLoading(true)

    const handler = window.PaystackPop.setup({
      key: paystackKey,
      email,
      amount: CATEGORY_PRICE * 100, // kobo
      currency: 'NGN',
      ref: `CMEL-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      metadata: {
        custom_fields: [
          { display_name: 'Customer Name', variable_name: 'name', value: name },
          { display_name: 'Category', variable_name: 'category', value: category.name },
        ]
      },
      callback: function(response) {
        setLoading(false)
        onSuccess({ email, name, reference: response.reference, category })
      },
      onClose: function() {
        setLoading(false)
      }
    })
    handler.openIframe()
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ padding: 32 }}>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>

        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: '2rem', marginBottom: 8 }}>{category.emoji}</div>
          <h2 style={{ fontSize: '1.3rem', marginBottom: 6 }}>Get Full Access</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{category.name}</p>
          <div style={{
            margin: '16px auto 0',
            display: 'inline-block',
            background: 'var(--gold)',
            color: '#0d0d1a',
            padding: '6px 20px',
            borderRadius: 999,
            fontWeight: 700,
            fontSize: '1.2rem',
          }}>
            ₦{CATEGORY_PRICE.toLocaleString()}
          </div>
        </div>

        <div className="form-group">
          <label>Full Name</label>
          <div style={{ position: 'relative' }}>
            <User size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={e => setName(e.target.value)}
              style={{ paddingLeft: 36 }}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <div style={{ position: 'relative' }}>
            <Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{ paddingLeft: 36 }}
            />
          </div>
        </div>

        {error && (
          <div style={{ color: 'var(--red)', fontSize: '0.85rem', marginBottom: 12, padding: '8px 12px', background: 'rgba(233,69,96,0.1)', borderRadius: 6 }}>
            {error}
          </div>
        )}

        <button className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '14px' }}
          onClick={handlePay} disabled={loading}>
          {loading ? <><div className="spinner" style={{ width: 18, height: 18, border: '2px solid #0d0d1a', borderTopColor: '#0d0d1a30' }} /> Processing...</> : <><Lock size={16} /> Pay ₦{CATEGORY_PRICE.toLocaleString()} with Paystack</>}
        </button>

        <div style={{ marginTop: 16, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'var(--muted)', fontSize: '0.8rem' }}>
          <Lock size={12} />
          <span>Secured by Paystack · 256-bit SSL encryption</span>
        </div>

        <div style={{ marginTop: 12, padding: '10px 14px', background: '#0a0a18', borderRadius: 8, border: '1px solid #1a1a3a', fontSize: '0.82rem', color: 'var(--muted)', textAlign: 'center' }}>
          After payment, the Google Drive link will appear on screen and be sent to your email.
        </div>
      </div>
    </div>
  )
}
