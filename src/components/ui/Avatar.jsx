import { useState } from 'react'
import { fileUrl } from '../../services/apiClient.js'

const initialOf = (name = '') => (name || '?').replace(/^((Dr|Prof|Md|Mst|Mrs|Mr)\.?\s+)+/i, '').trim().slice(0, 1).toUpperCase() || '?'

const GRADIENTS = [
  'linear-gradient(135deg, #2563eb, #38bdf8)',
  'linear-gradient(135deg, #0d9488, #2dd4bf)',
  'linear-gradient(135deg, #7c3aed, #c084fc)',
  'linear-gradient(135deg, #d97706, #fbbf24)',
  'linear-gradient(135deg, #e11d48, #fb7185)',
  'linear-gradient(135deg, #059669, #34d399)',
  'linear-gradient(135deg, #4f46e5, #818cf8)',
]

function getGradient(str = '') {
  let hash = 0
  for (let i = 0; i < str.length; i++) hash = (hash << 5) - hash + str.charCodeAt(i)
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length]
}

/**
 * Profile picture with an initial-letter fallback.
 * Accepts a user-like object (`person`: uploaded picture, or `photoUrl` for
 * real faculty photos hosted on ruet.ac.bd) or a raw `src`.
 */
export default function Avatar({ person, src, name, size = 44, className = '', style }) {
  const [failed, setFailed] = useState(false)
  const stored = person?.profilePicture?.storedAs
  const url = src || person?.photoUrl || (stored ? fileUrl(stored) : null)
  const label = name || person?.name || ''
  const hasImage = Boolean(url && !failed)

  return (
    <div
      className={`avatar-circle ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(12, Math.round(size * 0.38)),
        background: hasImage ? 'var(--panel-2)' : getGradient(label),
        color: hasImage ? 'var(--signal)' : '#ffffff',
        border: hasImage ? '1px solid var(--line-bright)' : '1px solid rgba(255,255,255,0.2)',
        fontWeight: 700,
        boxShadow: hasImage ? 'none' : 'inset 0 1px 1px rgba(255,255,255,0.25)',
        ...style,
      }}
      aria-label={label ? `${label}'s profile picture` : undefined}
    >
      {hasImage ? (
        <img src={url} alt={label} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      ) : (
        <span aria-hidden="true" style={{ letterSpacing: -0.5 }}>{initialOf(label)}</span>
      )}
    </div>
  )
}
