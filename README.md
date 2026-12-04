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
- **Динамическая фильтрация по периодам:** переключение между срезами за **7 дней**, **30 дней** и **1 год** с мгновенным пересчётом KPI и графиков.
- **Таблица транзакций:** живой поиск по контрагенту/ID, фильтрация по типу операции и статусу, сортировка по дате и сумме.
- **Светлая и тёмная темы:** реализованы через CSS-переменные с сохранением выбора в `localStorage` и автоматической перерисовкой цветов Chart.js.
- **Полная адаптивность (320px — 1920px+):** выдвижное drawer-меню на мобильных устройствах, адаптивные CSS Grid сетки и горизонтальный скролл таблиц.

---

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
