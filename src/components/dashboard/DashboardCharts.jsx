import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";
import "./DashboardCharts.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

export function DashboardCharts({ cashflow, categories }) {
  const [isDark, setIsDark] = useState(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr) return attr === "dark";
    return localStorage.getItem("finpulse-theme") === "dark";
  });

  // Отслеживаем переключение темы, чтобы перекрашивать сетку и подписи Chart.js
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

  const lineData = {
    labels: cashflow.labels,
    datasets: new Array(
      {
        label: "Поступления",
        data: cashflow.income,
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.12)",
        borderWidth: 2.5,
        tension: 0.35,
        fill: true,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
      {
        label: "Расходы",
        data: cashflow.expenses,
        borderColor: "#f59e0b",
        backgroundColor: "rgba(245, 158, 11, 0.08)",
        borderWidth: 2.5,
        tension: 0.35,
        fill: true,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ),
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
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
          font: { size: 12 },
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
        ticks: { color: textColor, font: { size: 12 } },
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: textColor,
          font: { size: 12 },
          callback: (value) => {
            if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
            if (value >= 1000) return `${Math.round(value / 1000)}K`;
            return value;
          },
        },
      },
    },
  };

  const doughnutData = {
    labels: categories.labels,
    datasets: new Array({
      data: categories.values,
      backgroundColor: new Array(
        "#2563eb",
        "#10b981",
        "#f59e0b",
        "#8b5cf6",
        "#64748b",
      ),
      borderColor: isDark ? "#111827" : "#ffffff",
      borderWidth: 3,
      hoverOffset: 6,
    }),
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: textColor,
          usePointStyle: true,
          boxWidth: 8,
          padding: 14,
          font: { size: 12 },
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) =>
            `${ctx.label}: ₽ ${ctx.parsed.toLocaleString("ru-RU")}`,
        },
      },
    },
  };

  return (
    <section className="charts-grid" aria-label="Финансовые графики">
      <article className="chart-card">
        <div className="chart-card__header">
          <div>
            <h2 className="chart-card__title">Денежный поток</h2>
            <p className="chart-card__subtitle">
              Динамика поступлений и расходов
            </p>
          </div>
        </div>
        <div className="chart-card__canvas-wrap">
          <Line data={lineData} options={lineOptions} />
        </div>
      </article>

      <article className="chart-card">
        <div className="chart-card__header">
          <div>
            <h2 className="chart-card__title">Структура расходов</h2>
            <p className="chart-card__subtitle">
              Распределение затрат по категориям
            </p>
          </div>
        </div>
        <div className="chart-card__canvas-wrap chart-card__canvas-wrap--doughnut">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </article>
    </section>
  );
}
