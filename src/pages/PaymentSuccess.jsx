import { useNavigate } from 'react-router-dom'
import { CheckCircle, Home } from 'lucide-react'

export default function PaymentSuccess() {
  const navigate = useNavigate()
  return (
    <main style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ textAlign: 'center', maxWidth: 480 }}>
        <CheckCircle size={64} color="#06d6a0" style={{ marginBottom: 20 }} />
        <h1 style={{ fontSize: '2rem', marginBottom: 12 }}>Payment Successful!</h1>
        <p style={{ color: 'var(--muted)', marginBottom: 32 }}>
          Your access link has been sent to your email. Check your inbox!
        </p>
        <button className="btn btn-gold" onClick={() => navigate('/')}>
          <Home size={16} /> Back to Home
        </button>
      </div>
    </main>
  )
}
