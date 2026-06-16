import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail, BookOpen } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      setError('Invalid email or password.')
    } else {
      navigate('/admin/dashboard')
    }
  }

  return (
    <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{
        background: 'var(--card-bg)',
        border: '1px solid #2a2a4a',
        borderRadius: 'var(--radius)',
        padding: '40px 36px',
        width: '100%',
        maxWidth: 420,
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, background: 'var(--gold)', borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px',
          }}>
            <BookOpen size={24} color="#0d0d1a" />
          </div>
          <h1 style={{ fontSize: '1.4rem', marginBottom: 6 }}>Admin Login</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Creative Mind E-Library</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input type="email" placeholder="admin@example.com" value={email}
                onChange={e => setEmail(e.target.value)} style={{ paddingLeft: 36 }} required />
            </div>
          </div>
          <div className="form-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input type="password" placeholder="••••••••" value={password}
                onChange={e => setPassword(e.target.value)} style={{ paddingLeft: 36 }} required />
            </div>
          </div>

          {error && (
            <div style={{ color: 'var(--red)', fontSize: '0.85rem', marginBottom: 14, padding: '8px 12px', background: 'rgba(233,69,96,0.1)', borderRadius: 6 }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: '0.95rem' }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </main>
  )
}
