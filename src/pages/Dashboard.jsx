import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosConfig";
import DashboardLayout from "../layouts/DashboardLayout";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, classesRes, matieresRes, evalRes, notesRes] =
          await Promise.all([
            api.get("/admin/users"),
            api.get("/management/classes"),
            api.get("/management/matieres"),
            api.get("/management/evaluations"),
            api.get("/management/notes/student/1"),
          ]);

        setStats({
          students: usersRes.data.length,
          classes: classesRes.data.length,
          matieres: matieresRes.data.length,
          evaluations: evalRes.data.length,
          notes: notesRes.data.length,
        });
      } catch (err) {
        console.error("Erreur en récupérant les stats :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading || !stats) {
    // Placeholder animé avec Tailwind
    return (
      <DashboardLayout>
        <h2 className="text-2xl font-bold mb-6 animate-pulse">Chargement...</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 bg-gray-200 rounded shadow h-24"></div>
          ))}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold mb-6">Bienvenue sur le Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link to="/users" className="p-4 bg-white rounded shadow hover:bg-gray-50 transition">
          <h3 className="text-lg font-semibold">Étudiants</h3>
          <p className="text-2xl">{stats.students}</p>
        </Link>

        <Link to="/classes" className="p-4 bg-white rounded shadow hover:bg-gray-50 transition">
          <h3 className="text-lg font-semibold">Classes</h3>
          <p className="text-2xl">{stats.classes}</p>
        </Link>

        <Link to="/matieres" className="p-4 bg-white rounded shadow hover:bg-gray-50 transition">
          <h3 className="text-lg font-semibold">Matières</h3>
          <p className="text-2xl">{stats.matieres}</p>
        </Link>

        <Link to="/evaluations" className="p-4 bg-white rounded shadow hover:bg-gray-50 transition">
          <h3 className="text-lg font-semibold">Évaluations</h3>
          <p className="text-2xl">{stats.evaluations}</p>
        </Link>

        <Link to="/notes" className="p-4 bg-white rounded shadow hover:bg-gray-50 transition">
          <h3 className="text-lg font-semibold">Notes</h3>
          <p className="text-2xl">{stats.notes}</p>
        </Link>
      </div>
    </DashboardLayout>
  );
}
