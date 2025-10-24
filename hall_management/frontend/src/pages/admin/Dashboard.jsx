import { useState } from "react";
import Students from "./StudentList";
import Transactions from "./Transactions";
import ComplaintsAdmin from "./ComplaintsAdmin";
import Supplies from "./Supplies";
import Notices from "./NoticeManager";

export default function WardenDashboard() {
  const [activeTab, setActiveTab] = useState("students");

  const tabs = [
    { key: "students", label: "Students" },
    { key: "transactions", label: "Transactions" },
    { key: "complaints", label: "Complaints" },
    { key: "supplies", label: "Supplies" },
    { key: "notices", label: "Notices" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r p-4 flex flex-col gap-4">
        <h2 className="text-xl font-bold mb-4">Warden Panel</h2>
        {tabs.map(t => (
          <button
            key={t.key}
            className={`text-left px-3 py-2 rounded hover:bg-slate-100 ${
              activeTab === t.key ? "bg-slate-200 font-semibold" : ""
            }`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </aside>

      {/* Content */}
      <main className="flex-1 p-6">
        {activeTab === "students" && <Students />}
        {activeTab === "transactions" && <Transactions />}
        {activeTab === "complaints" && <ComplaintsAdmin />}
        {activeTab === "supplies" && <Supplies />}
        {activeTab === "notices" && <Notices />}
      </main>
    </div>
  );
}
