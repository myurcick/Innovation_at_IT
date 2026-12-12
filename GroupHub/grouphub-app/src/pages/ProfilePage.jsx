import { useNavigate } from 'react-router-dom'
import Avatar from '../components/ui/Avatar'
import NavBar from '../components/ui/NavBar'
import { ChevronRight } from '../components/ui/Icons'

export default function ProfilePage() {
  const navigate = useNavigate()
  return (
    <>
      <NavBar title="Профіль" backLabel="Дашборд" backTo="/dashboard" />
      <div className="screen">
        <div className="profile-head">
          <Avatar initials="ЮМ" size={88} />
          <h1>Юрій Мазур</h1>
          <p>ФЕІ-31с</p>
        </div>
        <div className="section-title">Керування групою</div>
        <div className="group">
          <button className="row" onClick={() => navigate('/login')}>
            <span className="row-main">Увійти як староста</span>
            <span className="row-end"><ChevronRight /></span>
          </button>
        </div>
      </div>
    </>
  )
}
