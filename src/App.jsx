import { useState } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { KpiCards } from "./components/dashboard/KpiCards";
import { dashboardDataByPeriod } from "./data/mockData";
import "./components/layout/Layout.css";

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
          {activeTab === "dashboard" ? (
            <>
              <KpiCards items={currentData.kpi} />
            </>
          ) : (
            <div
              style={{
                padding: "40px 20px",
                textAlign: "center",
                color: "var(--text-secondary)",
              }}
            >
              Раздел «{activeTab}» находится в разработке. Переключитесь на
              вкладку «Дашборд».
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
