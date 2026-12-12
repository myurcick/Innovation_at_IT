import { PlusIcon } from './ui/Icons'
import '../styles/Dashboard.css'

// Один і той самий плюс: великий по центру, а після першого віджета плавно зменшується і їде у правий верхній кут.
export default function AddButton({ compact, onClick }) {
  return (
    <button
      className={`add-btn ${compact ? 'add-btn--small' : 'add-btn--big'}`}
      onClick={onClick}
      aria-label="Додати віджет"
    >
      <PlusIcon />
    </button>
  )
}
