import { useState } from "react";
import { CreditCard, Copy, Check, ShieldAlert, Plus } from "lucide-react";
import { walletsData } from "../../data/mockData";
import "./Pages.css";

export function WalletsPage() {
  const [copiedId, setCopiedId] = useState(null);
  const [frozenIds, setFrozenIds] = useState(new Array());

  const handleCopy = (id, number) => {
    navigator.clipboard.writeText(number);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleFreeze = (id) => {
    setFrozenIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : new Array(...prev, id),
    );
  };

  return (
    <div className="page-section">
      <div className="page-header-row">
        <div>
          <h2 className="page-heading">Счета и корпоративные карты</h2>
          <p className="page-subtext">
            Управление расчётными счетами и лимитами команд
          </p>
        </div>
        <button
          className="primary-btn"
          onClick={() =>
            alert("Демо-режим: открытие нового счёта доступно в полной версии.")
          }
        >
          <Plus size={18} />
          <span>Открыть счёт</span>
        </button>
      </div>

      <div className="wallets-grid">
        {walletsData.map((wallet) => {
          const isFrozen = frozenIds.includes(wallet.id);
          return (
            <article key={wallet.id} className="wallet-item">
              <div
                className={`bank-card ${isFrozen ? "bank-card--frozen" : ""}`}
                style={{ background: wallet.gradient }}
              >
                <div className="bank-card__top">
                  <span className="bank-card__bank">{wallet.bank}</span>
                  <CreditCard size={22} />
                </div>

                <div className="bank-card__balance">
                  ₽ {wallet.balance.toLocaleString("ru-RU")}
                </div>

                <div className="bank-card__bottom">
                  <div>
                    <p className="bank-card__name">{wallet.name}</p>
                    <p className="bank-card__number">{wallet.number}</p>
                  </div>
                  <button
                    className="bank-card__copy"
                    onClick={() => handleCopy(wallet.id, wallet.number)}
                    title="Скопировать реквизиты"
                  >
                    {copiedId === wallet.id ? (
                      <Check size={16} />
                    ) : (
                      <Copy size={16} />
                    )}
                  </button>
                </div>
              </div>

              <div className="wallet-item__actions">
                <span
                  className={`status-badge ${isFrozen ? "status-badge--failed" : "status-badge--completed"}`}
                >
                  {isFrozen ? "Заморожен" : "Активен"}
                </span>
                <button
                  className="table-reset-btn"
                  onClick={() => toggleFreeze(wallet.id)}
                >
                  <ShieldAlert size={15} />
                  <span>{isFrozen ? "Разморозить" : "Заморозить"}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
