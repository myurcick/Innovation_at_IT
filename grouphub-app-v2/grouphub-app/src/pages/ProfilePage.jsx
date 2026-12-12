import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../context/appData';
import { useTheme } from '../context/theme';
import { GROUP_NAME } from '../data/mockData';
import Modal from '../components/Modal';

// Посилання на Telegram-бота задається у .env: VITE_TELEGRAM_BOT_URL=https://t.me/<ім’я_бота>
const BOT_URL = import.meta.env.VITE_TELEGRAM_BOT_URL;

export default function ProfilePage() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { proInterest, markProInterest, resetWidgets } = useAppData();
  const [proOpen, setProOpen] = useState(false);

  return (
    <div className="fade-in profile">
      <div className="profile-avatar">ЮМ</div>
      <h2>Юрій Мазур</h2>
      <p className="muted">{GROUP_NAME}</p>

      <section className="panel">
        <h3 className="panel-title">Тема оформлення</h3>
        <div className="seg" role="group" aria-label="Тема оформлення">
          <button type="button" aria-pressed={theme === 'dark'} className={theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')}>
            Темна
          </button>
          <button type="button" aria-pressed={theme === 'light'} className={theme === 'light' ? 'active' : ''} onClick={() => setTheme('light')}>
            Світла
          </button>
        </div>
      </section>

      <section className="panel">
        <h3 className="panel-title">Нагадування в Telegram</h3>
        <p className="panel-text">Бот надсилатиме push-нагадування за 24 години до дедлайну.</p>
        {BOT_URL ? (
          <a className="ios-btn link-btn" href={BOT_URL} target="_blank" rel="noopener noreferrer">Підключити Telegram-бота</a>
        ) : (
          <button type="button" className="ios-btn secondary" disabled>Бот ще не підключено</button>
        )}
      </section>

      <section className="panel">
        <h3 className="panel-title">GroupHub Pro для групи</h3>
        <p className="panel-text">Хмарний архів лекцій, титулки за один клік, синхронізація з календарем, розширена статистика для старости.</p>
        <button type="button" className="ios-btn secondary" onClick={() => { markProInterest(); setProOpen(true); }}>
          {proInterest ? 'Інтерес зафіксовано ✓' : 'Активувати Pro для групи'}
        </button>
      </section>

      <button type="button" className="ios-btn" onClick={() => navigate('/login')}>Увійти як староста</button>
      <button type="button" className="ios-btn secondary" onClick={() => navigate('/dashboard')}>На дашборд</button>
      <button type="button" className="link-quiet" onClick={resetWidgets}>Скинути розташування віджетів</button>

      {proOpen && (
        <Modal title="Pro ще в розробці" onClose={() => setProOpen(false)}>
          <p className="panel-text">
            Дякуємо за інтерес! Платної підписки поки немає — ми лише перевіряємо, чи потрібні групам такі функції.
            Вашу відповідь збережено на цьому пристрої.
          </p>
          <button type="button" className="ios-btn" onClick={() => setProOpen(false)}>Зрозуміло</button>
        </Modal>
      )}
    </div>
  );
}
