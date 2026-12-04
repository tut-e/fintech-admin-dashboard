import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PieChart,
  Users,
  Settings,
  X,
} from "lucide-react";

const navItems = new Array(
  { id: "dashboard", label: "Дашборд", icon: LayoutDashboard },
  { id: "transactions", label: "Транзакции", icon: ArrowLeftRight },
  { id: "wallets", label: "Счета и карты", icon: Wallet },
  { id: "analytics", label: "Аналитика", icon: PieChart },
  { id: "clients", label: "Клиенты", icon: Users },
  { id: "settings", label: "Настройки", icon: Settings },
);

export function Sidebar({ activeTab, setActiveTab, isOpen, onClose }) {
  const handleSelect = (id) => {
    setActiveTab(id);
    onClose();
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar__header">
          <div className="sidebar__logo">
            <img src="./logo.svg" alt="FinPulse Logo" width="36" height="36" />
            <span>FinPulse</span>
          </div>
          <button
            className="icon-btn sidebar__close-btn"
            onClick={onClose}
            aria-label="Закрыть меню"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar__nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar__link ${isActive ? "sidebar__link--active" : ""}`}
                onClick={() => handleSelect(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__plan-card">
            <p className="sidebar__plan-title">FinPulse Pro</p>
            <p className="sidebar__plan-desc">Корпоративный тариф активен</p>
          </div>
        </div>
      </aside>
    </>
  );
}
