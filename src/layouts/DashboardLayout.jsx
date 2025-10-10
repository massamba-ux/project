import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function DashboardLayout({ children }) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className={`bg-white shadow-md transition-all duration-300 ${sidebarOpen ? "w-64" : "w-16"}`}>
        <div className="p-4 flex justify-between items-center border-b">
          <span className={`font-bold text-lg ${!sidebarOpen && "hidden"}`}>Académie</span>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600 focus:outline-none">
            {sidebarOpen ? "«" : "»"}
          </button>
        </div>
        <nav className="mt-4 flex flex-col gap-2">
          <Link to="/dashboard" className="p-3 hover:bg-gray-200 rounded flex items-center gap-2">
            <span>🏠</span>
            {sidebarOpen && <span>Dashboard</span>}
          </Link>
          <Link to="/classes" className="p-3 hover:bg-gray-200 rounded flex items-center gap-2">
            <span>📚</span>
            {sidebarOpen && <span>Classes</span>}
          </Link>
          <Link to="/matieres" className="p-3 hover:bg-gray-200 rounded flex items-center gap-2">
            <span>📝</span>
            {sidebarOpen && <span>Matières</span>}
          </Link>
          <Link to="/evaluations" className="p-3 hover:bg-gray-200 rounded flex items-center gap-2">
            <span>🧾</span>
            {sidebarOpen && <span>Évaluations</span>}
          </Link>
          <Link to="/notes" className="p-3 hover:bg-gray-200 rounded flex items-center gap-2">
            <span>📊</span>
            {sidebarOpen && <span>Notes</span>}
          </Link>
          <Link to="/profile" className="p-3 hover:bg-gray-200 rounded flex items-center gap-2">
            <span>👤</span>
            {sidebarOpen && <span>Profil</span>}
          </Link>
          <button
            onClick={handleLogout}
            className="p-3 hover:bg-gray-200 rounded flex items-center gap-2 text-red-500 mt-2"
          >
            <span>🚪</span>
            {sidebarOpen && <span>Déconnexion</span>}
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Système de Gestion Académique</h1>
        </header>

        {/* Page Content */}
        <main className="p-6 flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
