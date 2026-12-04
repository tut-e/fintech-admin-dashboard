import { useState, useRef, useEffect } from "react";
import { Menu, Bell, CheckCheck } from "lucide-react";
import { ThemeToggle } from "../ui/ThemeToggle";

const pageTitles = {
  dashboard: "Обзор финансов",
  transactions: "История транзакций",
  wallets: "Счета и карты",
  analytics: "Финансовая аналитика",
  clients: "База клиентов",
  settings: "Настройки системы",
};

const initialNotifications = new Array(
  {
    id: 1,
    title: "Поступление ₽ 450 000",
    desc: "ООО «ТехноСфера» оплатило счёт TRX-9482",
    time: "12 мин назад",
    unread: true,
  },
  {
    id: 2,
    title: "Платёж отклонён",
    desc: "Ошибка авторизации по операции TRX-9477",
    time: "2 часа назад",
    unread: true,
  },
  {
    id: 3,
    title: "Отчёт за ноябрь готов",
    desc: "Сформирована сводка по налогам и комиссиям",
    time: "Вчера, 18:30",
    unread: false,
  },
);

export function Header({ activeTab, onOpenSidebar }) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Закрываем выпадающее окно при клике вне него
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, new Array());

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false })),
    );
  };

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

        <div className="notif-wrapper" ref={notifRef}>
          <button
            className="icon-btn header__notif"
            onClick={() => setIsNotifOpen((prev) => !prev)}
            aria-label="Уведомления"
            aria-expanded={isNotifOpen}
          >
            <Bell size={20} />
            {unreadCount > 0 && <span className="header__notif-dot" />}
          </button>

          {isNotifOpen && (
            <div
              className="notif-dropdown"
              role="dialog"
              aria-label="Список уведомлений"
            >
              <div className="notif-dropdown__header">
                <span className="notif-dropdown__title">
                  Уведомления {unreadCount > 0 && `(${unreadCount})`}
                </span>
                {unreadCount > 0 && (
                  <button
                    className="notif-dropdown__read-btn"
                    onClick={markAllAsRead}
                  >
                    <CheckCheck size={14} />
                    <span>Прочитать все</span>
                  </button>
                )}
              </div>

              <div className="notif-dropdown__list">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`notif-item ${item.unread ? "notif-item--unread" : ""}`}
                  >
                    <div className="notif-item__top">
                      <strong>{item.title}</strong>
                      <span>{item.time}</span>
                    </div>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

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
