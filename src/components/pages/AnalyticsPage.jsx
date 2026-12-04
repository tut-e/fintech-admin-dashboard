import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { monthlyComparisonData } from "../../data/mockData";
import "./Pages.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const unitMetrics = new Array(
  {
    label: "Средний чек (AOV)",
    value: "₽ 485 000",
    note: "+8.4% к прошлому кварталу",
  },
  {
    label: "LTV клиента",
    value: "₽ 3 840 000",
    note: "Средний срок жизни 14 мес.",
  },
  {
    label: "Стоимость привлечения (CAC)",
    value: "₽ 112 000",
    note: "Окупаемость за 1.4 мес.",
  },
  {
    label: "Отток клиентов (Churn)",
    value: "1.8%",
    note: "Ниже целевого порога 2.5%",
  },
);

export function AnalyticsPage() {
  const [isDark, setIsDark] = useState(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr) return attr === "dark";
    return localStorage.getItem("finpulse-theme") === "dark";
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.getAttribute("data-theme") === "dark");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: new Array("data-theme"),
    });
    return () => observer.disconnect();
  }, new Array());

  const textColor = isDark ? "#94a3b8" : "#64748b";
  const gridColor = isDark
    ? "rgba(148, 163, 184, 0.1)"
    : "rgba(15, 23, 42, 0.06)";

  const barData = {
    labels: monthlyComparisonData.labels,
    datasets: new Array(
      {
        label: "Выручка",
        data: monthlyComparisonData.revenue,
        backgroundColor: "#2563eb",
        borderRadius: 6,
      },
      {
        label: "Чистая прибыль",
        data: monthlyComparisonData.profit,
        backgroundColor: "#10b981",
        borderRadius: 6,
      },
    ),
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        align: "end",
        labels: {
          color: textColor,
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 8,
          boxHeight: 8,
          padding: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) =>
            `${ctx.dataset.label}: ₽ ${ctx.parsed.y.toLocaleString("ru-RU")}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: textColor },
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: textColor,
          callback: (val) => `${(val / 1000000).toFixed(1)}M`,
        },
      },
    },
  };

  return (
    <div className="page-section">
      <div className="unit-grid">
        {unitMetrics.map((m) => (
          <article key={m.label} className="kpi-card">
            <span className="kpi-card__title">{m.label}</span>
            <div className="kpi-card__value">{m.value}</div>
            <span className="kpi-card__subtitle">{m.note}</span>
          </article>
        ))}
      </div>

      <article className="chart-card">
        <div className="chart-card__header">
          <h2 className="chart-card__title">
            Сравнение выручки и прибыли (2-е полугодие)
          </h2>
          <p className="chart-card__subtitle">
            Помесячная динамика рентабельности бизнеса
          </p>
        </div>
        <div className="chart-card__canvas-wrap">
          <Bar data={barData} options={barOptions} />
        </div>
      </article>
    </div>
  );
}
