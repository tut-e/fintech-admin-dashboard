import { useState } from "react";
import { Search, Mail } from "lucide-react";
import { clientsData } from "../../data/mockData";
import "./Pages.css";

export function ClientsPage() {
  const [query, setQuery] = useState("");

  const filtered = clientsData.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.contact.toLowerCase().includes(query.toLowerCase()) ||
      c.plan.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section className="table-card">
      <div className="table-card__header">
        <div>
          <h2 className="table-card__title">Корпоративные клиенты</h2>
          <p className="table-card__subtitle">
            Активная база B2B-партнёров: {filtered.length}
          </p>
        </div>

        <div className="table-search">
          <Search size={16} className="table-search__icon" />
          <input
            type="text"
            placeholder="Поиск по компании или тарифу..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="table-search__input"
          />
        </div>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Компания</th>
              <th>Контактное лицо</th>
              <th>Тариф</th>
              <th>Статус</th>
              <th className="text-right">Оборот (LTV)</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((client) => (
              <tr key={client.id}>
                <td className="data-table__id">{client.id}</td>
                <td className="data-table__client">{client.name}</td>
                <td>
                  <div className="client-contact">
                    <span>{client.contact}</span>
                    <a
                      href={`mailto:${client.email}`}
                      className="client-contact__mail"
                    >
                      <Mail size={13} />
                      <span>{client.email}</span>
                    </a>
                  </div>
                </td>
                <td>
                  <span className="plan-pill">{client.plan}</span>
                </td>
                <td>
                  <span
                    className={`status-badge ${
                      client.status === "active"
                        ? "status-badge--completed"
                        : "status-badge--failed"
                    }`}
                  >
                    {client.status === "active" ? "Активен" : "Приостановлен"}
                  </span>
                </td>
                <td className="data-table__amount text-right">
                  ₽ {client.totalPaid.toLocaleString("ru-RU")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
