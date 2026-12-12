import { useNavigate } from 'react-router-dom';

// Увага: це заглушка прототипу — пароль не перевіряється.
// Реальна авторизація старости потрібна разом із бекендом (Django REST).
export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="fade-in login">
      <h1>Вхід</h1>
      <p className="muted">Введіть пароль для доступу до панелі управління</p>

      <input type="password" placeholder="Пароль старости" className="ios-input" aria-label="Пароль старости" />

      <button type="button" className="ios-btn" onClick={() => navigate('/admin')}>Увійти</button>
      <button type="button" className="link-quiet" onClick={() => navigate(-1)}>Скасувати</button>
    </div>
  );
}
