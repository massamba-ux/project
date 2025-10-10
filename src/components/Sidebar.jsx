import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "🏠" },
    { name: "Classes", path: "/classes", icon: "📚" },
    { name: "Matières", path: "/matieres", icon: "📝" },
    { name: "Évaluations", path: "/evaluations", icon: "🧾" },
    { name: "Notes", path: "/notes", icon: "📊" },
    { name: "Profile", path: "/profile", icon: "👤" },
    { name: "Utilisateurs", path: "/users", icon: "👥" },
  ];

  return (
    <aside className={`bg-gray-800 text-white transition-all duration-300 ${open ? "w-60" : "w-16"} min-h-screen`}>
      <div className="p-4 flex justify-between items-center border-b border-gray-700">
        {open && <span className="font-bold text-lg">Académie</span>}
        <button onClick={() => setOpen(!open)} className="text-white focus:outline-none">
          {open ? "«" : "»"}
        </button>
      </div>

      <nav className="mt-4 flex flex-col gap-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="p-3 hover:bg-gray-700 rounded flex items-center gap-2"
          >
            <span>{item.icon}</span>
            {open && <span>{item.name}</span>}
          </Link>
        ))}

        <button
          onClick={handleLogout}
          className="p-3 hover:bg-gray-700 rounded flex items-center gap-2 text-red-500 mt-4"
        >
          <span>🚪</span>
          {open && <span>Déconnexion</span>}
        </button>
      </nav>
    </aside>
  );
}
