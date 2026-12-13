import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const navigate = useNavigate()

  return (
    <div className="login">
      <h1>Панель старости</h1>
      <p>Демо-режим: керування групою не захищене паролем.</p>
      <button className="btn" type="button" onClick={() => navigate('/admin')}>Відкрити панель</button>
      <button className="link" type="button" onClick={() => navigate(-1)}>Скасувати</button>
    </div>
  )
}
