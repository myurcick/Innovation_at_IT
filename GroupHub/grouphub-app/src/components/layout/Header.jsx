import { useNavigate } from 'react-router-dom'
import Avatar from '../ui/Avatar'
import '../../styles/Header.css'

export default function Header({ user }) {
  const navigate = useNavigate()
  return (
    <header className="header">
      <Avatar initials={user.initials} size={36} onClick={() => navigate('/profile')} label="Профіль" />
      <div>
        <div className="header-group">{user.group}</div>
        <div className="header-sub">Мій дашборд</div>
      </div>
    </header>
  )
}
