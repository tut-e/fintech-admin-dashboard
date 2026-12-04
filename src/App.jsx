import { useState } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import "./components/layout/Layout.css";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
            <p style={{ color: "var(--text-secondary)" }}>
              Здесь скоро появятся карточки KPI, графики и таблица транзакций!
            </p>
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
