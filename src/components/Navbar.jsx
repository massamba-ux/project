import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      {/* Titre / Logo */}
      <h1 className="text-xl font-bold text-gray-800">Système de Gestion Académique</h1>

      {/* Menu Profil */}
      <div className="relative">
        <button
          onClick={() => setProfileMenuOpen(!profileMenuOpen)}
          className="flex items-center gap-2 focus:outline-none"
        >
          <span>👤</span>
          <span className="hidden md:block">Admin</span>
        </button>

        {profileMenuOpen && (
          <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded border border-gray-200 z-50">
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
            >
              Déconnexion
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
