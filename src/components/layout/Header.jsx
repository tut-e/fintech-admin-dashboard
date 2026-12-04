import { Menu, Bell } from "lucide-react";
import { ThemeToggle } from "../ui/ThemeToggle";

const pageTitles = {
  dashboard: "Обзор финансов",
  transactions: "История транзакций",
  wallets: "Счета и карты",
  analytics: "Финансовая аналитика",
  clients: "База клиентов",
  settings: "Настройки системы",
};

export function Header({ activeTab, onOpenSidebar }) {
  return (
    <header className="header">
      <div className="header__left">
        <button
          className="icon-btn header__burger"
          onClick={onOpenSidebar}
          aria-label="Открыть меню"
        >
          <Menu size={22} />
        </button>
        <h1 className="header__title">{pageTitles[activeTab] || "Дашборд"}</h1>
      </div>

      <div className="header__right">
        <ThemeToggle />

        <button className="icon-btn header__notif" aria-label="Уведомления">
          <Bell size={20} />
          <span className="header__notif-dot" />
        </button>

        <div className="header__profile">
          <div className="header__avatar">ИИ</div>
          <div className="header__user-info">
            <span className="header__user-name">Иван И.</span>
            <span className="header__user-role">Фин. директор</span>
          </div>
        </div>
      </div>
    </header>
  );
}
