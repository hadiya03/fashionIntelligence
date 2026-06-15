// ─── Shared reusable components ───────────────────────────────────────────────

export const Badge = ({ text, color = 'gold' }) => {
  const colors = {
    gold:   { bg: 'rgba(201,168,76,0.15)',   text: '#C9A84C', border: 'rgba(201,168,76,0.3)'   },
    green:  { bg: 'rgba(34,197,94,0.15)',    text: '#16a34a', border: 'rgba(34,197,94,0.3)'    },
    red:    { bg: 'rgba(239,68,68,0.15)',    text: '#dc2626', border: 'rgba(239,68,68,0.3)'    },
    blue:   { bg: 'rgba(59,130,246,0.15)',   text: '#3b82f6', border: 'rgba(59,130,246,0.3)'   },
  }
  const c = colors[color] || colors.gold
  return (
    <span style={{
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
      letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap'
    }}>{text}</span>
  )
}

export const StatCard = ({ label, value, icon, accent = '#C9A84C', sub }) => (
  <div style={{
    background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 10,
    padding: '20px 24px', position: 'relative', overflow: 'hidden'
  }} className="fade-in">
    <div style={{ position: 'absolute', top: 16, right: 16, fontSize: 24, opacity: 0.12 }}>{icon}</div>
    <div style={{ color: '#555', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
    <div style={{ color: accent, fontSize: 30, fontWeight: 700, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ color: '#444', fontSize: 11, marginTop: 6 }}>{sub}</div>}
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${accent}44, transparent)` }} />
  </div>
)

export const Spinner = ({ size = 20 }) => (
  <div style={{ width: size, height: size, border: `2px solid #2a2a2a`, borderTop: `2px solid #C9A84C`, borderRadius: '50%' }} className="spin" />
)

export const Modal = ({ title, onClose, children, width = 460 }) => (
  <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
    <div style={{ background: '#0d0d0d', border: '1px solid #2a2a2a', borderRadius: 14, padding: 32, width: '100%', maxWidth: width, maxHeight: '90vh', overflowY: 'auto' }} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>{title}</h2>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#555', fontSize: 20, padding: 0 }}>✕</button>
      </div>
      {children}
    </div>
  </div>
)

export const FormField = ({ label, children }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ color: '#666', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>{label}</label>
    {children}
  </div>
)

export const BtnPrimary = ({ children, onClick, disabled, style = {} }) => (
  <button onClick={onClick} disabled={disabled} style={{
    background: disabled ? '#333' : '#C9A84C', color: disabled ? '#888' : '#000',
    border: 'none', padding: '11px 24px', borderRadius: 6, fontWeight: 700,
    fontSize: 13, letterSpacing: '0.05em', cursor: disabled ? 'not-allowed' : 'pointer', ...style
  }}>{children}</button>
)

export const BtnSecondary = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{
    background: 'transparent', color: '#C9A84C', border: '1px solid #C9A84C',
    padding: '11px 24px', borderRadius: 6, fontWeight: 600, fontSize: 13, ...style
  }}>{children}</button>
)

export const BtnGhost = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{
    background: 'transparent', color: '#888', border: '1px solid #2a2a2a',
    padding: '8px 16px', borderRadius: 6, fontSize: 12, ...style
  }}>{children}</button>
)

export const PageHeader = ({ title, subtitle, action }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
    <div>
      <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 600, margin: '0 0 4px' }}>{title}</h1>
      {subtitle && <p style={{ color: '#555', fontSize: 14, margin: 0 }}>{subtitle}</p>}
    </div>
    {action}
  </div>
)

export const Card = ({ children, style = {} }) => (
  <div style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: 10, padding: 24, ...style }}>
    {children}
  </div>
)

export const SearchBar = ({ value, onChange, placeholder = 'Search...' }) => (
  <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
    style={{ background: '#0d0d0d', border: '1px solid #2a2a2a', borderRadius: 6, padding: '9px 14px', color: '#fff', fontSize: 14 }} />
)

export const GoldDivider = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '48px 0' }}>
    <div style={{ flex: 1, height: 1, background: '#111' }} />
    <div style={{ color: '#C9A84C', fontSize: 18 }}>◈</div>
    <div style={{ flex: 1, height: 1, background: '#111' }} />
  </div>
)
