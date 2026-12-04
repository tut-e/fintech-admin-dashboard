import { useState } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { KpiCards } from "./components/dashboard/KpiCards";
import { DashboardCharts } from "./components/dashboard/DashboardCharts";
import { TransactionsTable } from "./components/dashboard/TransactionsTable";
import { WalletsPage } from "./components/pages/WalletsPage";
import { AnalyticsPage } from "./components/pages/AnalyticsPage";
import { ClientsPage } from "./components/pages/ClientsPage";
import { SettingsPage } from "./components/pages/SettingsPage";
import { dashboardDataByPeriod, initialTransactions } from "./data/mockData";
import "./components/layout/Layout.css";

const periodOptions = new Array(
  { id: "7d", label: "7 дней" },
  { id: "30d", label: "30 дней" },
  { id: "1y", label: "Год" },
);

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [period, setPeriod] = useState("30d");

  const currentData = dashboardDataByPeriod[period];

  return (
    <div className="app-layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-wrapper">
        <Header
          activeTab={activeTab}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />

        <main className="main-content">
          {activeTab === "dashboard" && (
            <>
              <div className="dashboard-toolbar">
                <span className="dashboard-toolbar__label">
                  Отчётный период:
                </span>
                <div className="period-switcher">
                  {periodOptions.map((item) => (
                    <button
                      key={item.id}
                      className={`period-switcher__btn ${
                        period === item.id ? "period-switcher__btn--active" : ""
                      }`}
                      onClick={() => setPeriod(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <KpiCards items={currentData.kpi} />
              <DashboardCharts
                cashflow={currentData.cashflow}
                categories={currentData.categories}
              />
              <TransactionsTable transactions={initialTransactions} />
            </>
          )}

          {activeTab === "transactions" && (
            <TransactionsTable transactions={initialTransactions} />
          )}

          {activeTab === "wallets" && <WalletsPage />}
          {activeTab === "analytics" && <AnalyticsPage />}
          {activeTab === "clients" && <ClientsPage />}
          {activeTab === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}

export default App;
