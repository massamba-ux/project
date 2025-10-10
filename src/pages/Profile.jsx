import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../api/axiosConfig";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/user"); // endpoint pour l'utilisateur connecté
        setUser(res.data.user);
      } catch (err) {
        console.error("Erreur en récupérant le profil :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-4 mt-6">
          <div className="h-6 bg-gray-300 rounded w-1/3"></div>
          <div className="h-6 bg-gray-300 rounded w-2/3"></div>
          <div className="h-6 bg-gray-300 rounded w-1/2"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold mb-4">Mon Profil</h2>
      <div className="bg-white shadow rounded p-6 space-y-2">
        <p><strong>Nom :</strong> {user?.name || "—"}</p>
        <p><strong>Email :</strong> {user?.email || "—"}</p>
        <p><strong>Rôle :</strong> {user?.role || "—"}</p>
        <p><strong>Créé le :</strong> {user?.created_at ? new Date(user.created_at).toLocaleDateString() : "—"}</p>
      </div>
    </DashboardLayout>
  );
}
