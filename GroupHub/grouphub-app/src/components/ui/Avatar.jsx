import '../../styles/Header.css'

export default function Avatar({ initials, size = 36, onClick, label }) {
  const style = { width: size, height: size, fontSize: size * 0.4 }
  if (!onClick) return <div className="avatar" style={style}>{initials}</div>
  return (
    <button className="avatar" style={style} onClick={onClick} aria-label={label}>
      {initials}
    </button>
  )
}
