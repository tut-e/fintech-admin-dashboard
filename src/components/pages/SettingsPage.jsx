import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import "./Pages.css";

export function SettingsPage() {
  const [companyName, setCompanyName] = useState("FinPulse Technologies LLC");
  const [userName, setUserName] = useState("Иван Иванов");
  const [email, setEmail] = useState("i.ivanov@finpulse.io");
  const [twoFactor, setTwoFactor] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="settings-layout">
      <form className="settings-card" onSubmit={handleSubmit}>
        <h2 className="chart-card__title">Профиль и реквизиты организации</h2>
        <p className="chart-card__subtitle">
          Основные данные учётной записи администратора
        </p>

        <div className="settings-fields">
          <label className="form-group">
            <span>Название организации</span>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="form-input"
            />
          </label>

          <label className="form-group">
            <span>Имя и фамилия</span>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="form-input"
            />
          </label>

          <label className="form-group">
            <span>Рабочий Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </label>
        </div>

        <div className="settings-toggles">
          <label className="toggle-row">
            <div>
              <strong>Двухфакторная аутентификация (2FA)</strong>
              <p>Подтверждение крупных платежей через одноразовый код</p>
            </div>
            <input
              type="checkbox"
              checked={twoFactor}
              onChange={(e) => setTwoFactor(e.target.checked)}
            />
          </label>

          <label className="toggle-row">
            <div>
              <strong>Уведомления о транзакциях</strong>
              <p>Мгновенные отчёты при поступлениях свыше ₽ 100 000</p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
            />
          </label>
        </div>

        <div className="settings-footer">
          <button type="submit" className="primary-btn">
            Сохранить изменения
          </button>

          {saved && (
            <span className="save-toast">
              <CheckCircle2 size={16} />
              Настройки сохранены
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
