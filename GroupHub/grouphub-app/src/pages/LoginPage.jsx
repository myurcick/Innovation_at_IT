import { useNavigate } from 'react-router-dom'
import FormRow from '../components/ui/FormRow'

export default function LoginPage() {
  const navigate = useNavigate()
  // Тимчасово: пароль не перевіряється, «Увійти» одразу відкриває панель старости.
  const submit = (e) => { e.preventDefault(); navigate('/admin') }

  return (
    <form className="login" onSubmit={submit}>
      <h1>Вхід для старости</h1>
      <p>Введіть пароль, щоб керувати розкладом групи</p>
      <div className="group">
        <FormRow label="Пароль">
          <input className="input" type="password" placeholder="Обов'язково" autoComplete="current-password" />
        </FormRow>
      </div>
      <button className="btn" type="submit">Увійти</button>
      <button className="link" type="button" onClick={() => navigate(-1)}>Скасувати</button>
    </form>
  )
}
