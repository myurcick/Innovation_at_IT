import { Outlet, useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';

export default function MainLayout() {
  const navigate = useNavigate();

  return (
    <div className="desktop-container">
      <header className="top-nav">
        <button type="button" className="nav-brand" onClick={() => navigate('/dashboard')} aria-label="GroupHub — на дашборд">
          Group<span>Hub</span>
        </button>

        <div className="nav-actions">
          <ThemeToggle />
          <button type="button" className="nav-avatar" onClick={() => navigate('/profile')} title="Профіль" aria-label="Профіль">
            ЮМ
          </button>
        </div>
      </header>

      <main className="main-area">
        <Outlet />
      </main>
    </div>
  );
}
