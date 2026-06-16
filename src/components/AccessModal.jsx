import { X, ExternalLink, CheckCircle, Mail } from 'lucide-react'

export default function AccessModal({ data, onClose }) {
  if (!data) return null
  const { category, email } = data

  return (
    <div className="overlay">
      <div className="modal" style={{ padding: 36, textAlign: 'center' }}>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>

        <div style={{
          width: 64, height: 64,
          background: 'rgba(6,214,160,0.15)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
        }}>
          <CheckCircle size={32} color="#06d6a0" />
        </div>

        <h2 style={{ fontSize: '1.4rem', marginBottom: 8 }}>Payment Successful! 🎉</h2>
        <p style={{ color: 'var(--muted)', marginBottom: 24, fontSize: '0.9rem' }}>
          You now have full access to <strong style={{ color: 'var(--text)' }}>{category.name}</strong>
        </p>

        <div style={{
          background: '#0a0a18',
          border: '1px solid #2a2a4a',
          borderRadius: 12,
          padding: 20,
          marginBottom: 20,
        }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
            Your Google Drive Access Link
          </div>
          <div style={{
            background: '#1a1a2e',
            borderRadius: 8,
            padding: '10px 14px',
            fontSize: '0.8rem',
            color: 'var(--muted)',
            wordBreak: 'break-all',
            marginBottom: 14,
            border: '1px solid #2a2a4a',
          }}>
            {category.driveLink}
          </div>
          <a href={category.driveLink} target="_blank" rel="noopener noreferrer"
            className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
            <ExternalLink size={16} />
            Open Google Drive Folder
          </a>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '12px 16px',
          background: 'rgba(249,199,79,0.08)',
          borderRadius: 8,
          border: '1px solid rgba(249,199,79,0.2)',
          fontSize: '0.85rem',
          color: 'var(--muted)',
          marginBottom: 16,
        }}>
          <Mail size={16} color="var(--gold)" style={{ flexShrink: 0 }} />
          <span>A copy of this link has been sent to <strong style={{ color: 'var(--text)' }}>{email}</strong></span>
        </div>

        <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}
