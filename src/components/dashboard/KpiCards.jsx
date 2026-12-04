import { Wallet, ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";
import "./KpiCards.css";

const iconMap = {
  wallet: Wallet,
  arrowUpRight: ArrowUpRight,
  arrowDownRight: ArrowDownRight,
  trendingUp: TrendingUp,
};

export function KpiCards({ items }) {
  return (
    <section className="kpi-grid" aria-label="Ключевые показатели">
      {items.map((item) => {
        const Icon = iconMap[item.icon] || Wallet;
        return (
          <article key={item.id} className="kpi-card">
            <div className="kpi-card__top">
              <span className="kpi-card__title">{item.title}</span>
              <div className="kpi-card__icon">
                <Icon size={18} />
              </div>
            </div>

            <div className="kpi-card__value">{item.value}</div>

            <div className="kpi-card__footer">
              <span
                className={`kpi-card__badge ${
                  item.isPositive
                    ? "kpi-card__badge--positive"
                    : "kpi-card__badge--negative"
                }`}
              >
                {item.change}
              </span>
              <span className="kpi-card__subtitle">{item.subtitle}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
