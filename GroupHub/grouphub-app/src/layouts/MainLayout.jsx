import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'

const USER = { name: 'Юрій Мазур', initials: 'ЮМ', group: 'ФЕІ-31с' }

export default function MainLayout() {
  return (
    <>
      <Header user={USER} />
      <main>
        <Outlet />
      </main>
    </>
  )
}
