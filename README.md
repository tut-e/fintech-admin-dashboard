<div align="center">
  <img src="./.github/banner.svg" alt="FinPulse Admin Banner" width="100%" />

<br /><br />

[![Live Demo](https://shields.io/badge/Live_Demo-Открыть_сайт-2ea44f?style=for-the-badge)](https://tut-e.github.io/fintech-admin-dashboard/)
[![GitHub Repo](https://shields.io/badge/GitHub-Исходный_код-181717?style=for-the-badge&logo=github)](https://github.com/tut-e/fintech-admin-dashboard)

  <br />

![HTML5](https://shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://shields.io/badge/JavaScript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![React](https://shields.io/badge/React-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://shields.io/badge/Vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Chart.js](https://shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)

</div>

---

## О проекте

**FinPulse** — современная адаптивная панель администратора и финтех-дашборд, разработанная на **React**, **JavaScript (ES6+)**, **Chart.js** и чистом **CSS**. Проект демонстрирует архитектуру клиентского аналитического приложения с поддержкой тем оформления, интерактивной визуализацией финансовых потоков и фильтрацией данных в реальном времени.

---

## Демо и исходный код

- **Рабочий сайт (Live Demo):** [https://tut-e.github.io/fintech-admin-dashboard/](https://tut-e.github.io/fintech-admin-dashboard/)
- **Репозиторий с кодом (GitHub):** [https://github.com/tut-e/fintech-admin-dashboardm](https://github.com/tut-e/fintech-admin-dashboard)

---

## Скриншоты

|                                  Desktop версия                                   |                                  Mobile версия                                  |
| :-------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------: |
| <img src="./.github/screenshot-desktop.png" alt="FinPulse Desktop" width="600" /> | <img src="./.github/screenshot-mobile.png" alt="FinPulse Mobile" width="220" /> |

---

## Функциональность

- **Аналитический Dashboard:** KPI-карточки с индикаторами динамики (общий баланс, поступления, расходы, чистая прибыль).
- **Интерактивные графики (Chart.js):**
  - Линейный график денежного потока (_Cash Flow_) с плавными кривыми и кастомными подсказками.
  - Кольцевая диаграмма (_Doughnut_) структуры расходов по категориям.
  - Столбчатый график (_Bar Chart_) помесячного сравнения выручки и чистой прибыли.
- **Динамическая фильтрация по периодам:** переключение между срезами за **7 дней**, **30 дней** и **1 год** с мгновенным пересчётом KPI и графиков.
- **Многостраничная навигация (6 разделов):**
  - **Дашборд:** сводная аналитика, графики и последние операции.
  - **Транзакции:** полная таблица с живым поиском по контрагенту/ID, фильтрацией по типу операции и статусу, сортировкой по дате и сумме.
  - **Счета и карты:** управление расчётными счетами и корпоративными картами с копированием реквизитов в один клик и заморозкой карт.
  - **Аналитика:** ключевые метрики юнит-экономики (_AOV_, _LTV_, _CAC_, _Churn_) и график рентабельности.
  - **Клиенты:** база B2B-партнёров с поиском по компаниям и тарифам.
  - **Настройки:** управление профилем организации, 2FA и параметрами уведомлений.
- **Центр уведомлений:** интерактивное выпадающее меню в шапке с подсчётом непрочитанных событий и массовой отметкой о прочтении.
- **Светлая и тёмная темы:** реализованы через CSS-переменные с синхронной инициализацией до первого рендера (без мерцания) и автоматической перерисовкой цветов Chart.js.
- **Полная адаптивность (320px — 1920px+):** выдвижное drawer-меню на мобильных устройствах, адаптивные CSS Grid сетки и горизонтальный скролл таблиц.

---

## Архитектура проекта

```text
finpulse-dashboard/
├── .github/
│   ├── banner.svg                 # Векторный баннер для шапки репозитория
│   ├── screenshot-desktop.png     # Превью-изображение для GitHub Desktop version
│   └── screenshot-mobile.png      # Превью-изображение для GitHub Mobile version
├── public/
│   ├── logo.svg                   # Фирменный SVG-логотип и фавиконка
│   └── og-banner.png              # Превью-изображение для Open Graph (соцсети и мессенджеры)
├── src/
│   ├── components/
│   │   ├── dashboard/             # Компоненты главного экрана аналитики
│   │   │   ├── DashboardCharts.jsx / .css   # Линейный и кольцевой графики (Chart.js)
│   │   │   ├── KpiCards.jsx / .css          # Карточки ключевых метрик
│   │   │   └── TransactionsTable.jsx / .css # Таблица с поиском, фильтрами и сортировкой
│   │   ├── layout/                # Каркас приложения и навигация
│   │   │   ├── Header.jsx                   # Верхняя панель, профиль и центр уведомлений
│   │   │   ├── Layout.css                   # Стили сетки и адаптивного drawer-меню
│   │   │   └── Sidebar.jsx                  # Боковое меню навигации
│   │   ├── pages/                 # Внутренние разделы админ-панели
│   │   │   ├── AnalyticsPage.jsx            # Юнит-экономика и столбчатый график прибыли
│   │   │   ├── ClientsPage.jsx              # База B2B-клиентов с поиском
│   │   │   ├── Pages.css                    # Общие стили внутренних страниц
│   │   │   ├── SettingsPage.jsx             # Настройки профиля, 2FA и уведомлений
│   │   │   └── WalletsPage.jsx              # Управление расчётными счетами и картами
│   │   └── ui/                    # Переиспользуемые UI-элементы
│   │       └── ThemeToggle.jsx              # Переключатель светлой и тёмной темы
│   ├── data/
│   │   └── mockData.js            # Структурированные мок-данные по периодам и разделам
│   ├── styles/
│   │   ├── global.css             # Базовый сброс стилей и типографика
│   │   └── variables.css          # CSS-переменные светлой и тёмной тем
│   ├── App.jsx                    # Корневой компонент и маршрутизация вкладок
│   └── main.jsx                   # Точка входа приложения
├── index.html                     # HTML-шаблон с SEO/OG мета-тегами и предзагрузкой темы
├── package.json                   # Зависимости и скрипты сборки/деплоя
└── vite.config.js                 # Конфигурация сборщика Vite
```

## Технологический стек

- **HTML5** (семантическая вёрстка)
- **CSS3** (Custom Properties, CSS Grid, Flexbox, Media Queries)
- **JavaScript (ES6+)** (работа с массивами, фильтрация, сортировка, `localStorage`)
- **React** (функциональные компоненты, хуки `useState`, `useEffect`, `useMemo`)
- **Vite** (сборка и dev-сервер)
- **Chart.js / react-chartjs-2** (визуализация данных)
- **Lucide React** (векторные иконки)
- **Conventional Commits** (стандартизированная история коммитов)

---

## Локальный запуск

```bash
# Клонировать репозиторий
git clone https://github.com/tut-e/fintech-admin-dashboard

# Перейти в папку проекта
cd fintech-dashboard

# Установить зависимости
npm install

# Запустить в режиме разработки
npm run dev
```

---

## Деплой на GitHub Pages

```bash
npm run deploy
```
