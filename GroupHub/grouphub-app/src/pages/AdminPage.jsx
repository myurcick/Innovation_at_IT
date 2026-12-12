import { useState } from 'react'
import NavBar from '../components/ui/NavBar'
import Segmented from '../components/ui/Segmented'
import ScheduleManager from '../components/admin/ScheduleManager'
import DeadlineManager from '../components/admin/DeadlineManager'
import ResourceManager from '../components/admin/ResourceManager'

const TABS = [
  { value: 'schedule', label: 'Розклад' },
  { value: 'deadlines', label: 'Дедлайни' },
  { value: 'resources', label: 'Матеріали' },
]
const PANELS = { schedule: ScheduleManager, deadlines: DeadlineManager, resources: ResourceManager }

export default function AdminPage() {
  const [tab, setTab] = useState('schedule')
  const Panel = PANELS[tab]
  return (
    <>
      <NavBar title="Панель старости" backLabel="Дашборд" backTo="/dashboard" />
      <div className="screen">
        <Segmented options={TABS} value={tab} onChange={setTab} />
        <Panel />
      </div>
    </>
  )
}
