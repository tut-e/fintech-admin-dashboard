import { useState, useMemo } from "react";
import { Search, ArrowUpDown, RotateCcw } from "lucide-react";
import "./TransactionsTable.css";

const statusLabels = {
  completed: "Выполнено",
  pending: "В обработке",
  failed: "Отклонено",
};

export function TransactionsTable({ transactions }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState({
    key: "date",
    direction: "desc",
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "desc" ? "asc" : "desc",
    }));
  };

  const resetFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setTypeFilter("all");
    setSortConfig({ key: "date", direction: "desc" });
  };

  const filteredTransactions = useMemo(
    () => {
      return transactions
        .filter((item) => {
          const query = searchQuery.toLowerCase().trim();
          const matchesSearch =
            item.client.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query) ||
            item.id.toLowerCase().includes(query);

          const matchesStatus =
            statusFilter === "all" || item.status === statusFilter;
          const matchesType = typeFilter === "all" || item.type === typeFilter;

          return matchesSearch && matchesStatus && matchesType;
        })
        .sort((a, b) => {
          const modifier = sortConfig.direction === "asc" ? 1 : -1;
          if (sortConfig.key === "amount") {
            return (a.amount - b.amount) * modifier;
          }
          return a.date.localeCompare(b.date) * modifier;
        });
    },
    new Array(transactions, searchQuery, statusFilter, typeFilter, sortConfig),
  );

  const hasActiveFilters =
    searchQuery !== "" || statusFilter !== "all" || typeFilter !== "all";

  return (
    <section className="table-card" aria-label="Последние транзакции">
      <div className="table-card__header">
        <div>
          <h2 className="table-card__title">Последние транзакции</h2>
          <p className="table-card__subtitle">
            Найдено операций: {filteredTransactions.length}
          </p>
        </div>

        <div className="table-filters">
          <div className="table-search">
            <Search size={16} className="table-search__icon" />
            <input
              type="text"
              placeholder="Поиск по клиенту или ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="table-search__input"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="table-select"
            aria-label="Фильтр по типу операции"
          >
            <option value="all">Все операции</option>
            <option value="income">Поступления</option>
            <option value="expense">Расходы</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="table-select"
            aria-label="Фильтр по статусу"
          >
            <option value="all">Все статусы</option>
            <option value="completed">Выполнено</option>
            <option value="pending">В обработке</option>
            <option value="failed">Отклонено</option>
          </select>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="table-reset-btn"
              title="Сбросить фильтры"
            >
              <RotateCcw size={16} />
              <span>Сбросить</span>
            </button>
          )}
        </div>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Контрагент</th>
              <th>Категория</th>
              <th>
                <button className="sort-btn" onClick={() => handleSort("date")}>
                  <span>Дата</span>
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th>Статус</th>
              <th className="text-right">
                <button
                  className="sort-btn sort-btn--right"
                  onClick={() => handleSort("amount")}
                >
                  <span>Сумма</span>
                  <ArrowUpDown size={14} />
                </button>
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((trx) => (
                <tr key={trx.id}>
                  <td className="data-table__id">{trx.id}</td>
                  <td className="data-table__client">{trx.client}</td>
                  <td className="data-table__category">{trx.category}</td>
                  <td className="data-table__date">
                    {new Date(trx.date).toLocaleDateString("ru-RU")}
                  </td>
                  <td>
                    <span
                      className={`status-badge status-badge--${trx.status}`}
                    >
                      {statusLabels[trx.status]}
                    </span>
                  </td>
                  <td
                    className={`data-table__amount text-right ${
                      trx.type === "income"
                        ? "data-table__amount--income"
                        : "data-table__amount--expense"
                    }`}
                  >
                    {trx.type === "income" ? "+" : "−"} ₽{" "}
                    {trx.amount.toLocaleString("ru-RU")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="data-table__empty">
                  По вашему запросу транзакций не найдено. Попробуйте изменить
                  фильтры.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
