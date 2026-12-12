import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from './Icons'
import '../../styles/Header.css'

export default function NavBar({ title, backLabel = 'Назад', backTo }) {
  const navigate = useNavigate()
  return (
    <header className="navbar">
      <button className="navbar-back" onClick={() => (backTo ? navigate(backTo) : navigate(-1))}>
        <ChevronLeft /> {backLabel}
      </button>
      <h1 className="navbar-title">{title}</h1>
    </header>
  )
}
