// src/pages/Classes.jsx
import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import DashboardLayout from "../layouts/DashboardLayout";
import Toast from "../components/Toast";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nom, setNom] = useState("");
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: "", type: "info" });

  const showToast = (message, type = "success") => setToast({ show: true, message, type });

  const fetchClasses = async () => {
    setLoading(true);
    try {
      const res = await api.get("/classes");
      // si la réponse est paginée, adaptez : res.data.data
      setClasses(res.data);
    } catch (err) {
      console.error(err);
      showToast("Impossible de charger les classes", "error");
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchClasses(); }, []);

  const resetForm = () => {
    setNom("");
    setEditId(null);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      if (editId) {
        await api.put(`/classes/${editId}`, { nom });
        showToast("Classe mise à jour");
      } else {
        await api.post("/classes", { nom });
        showToast("Classe ajoutée");
      }
      resetForm();
      fetchClasses();
    } catch (err) {
      if (err.response?.status === 422) {
        // erreurs de validation
        setErrors(err.response.data.errors || {});
      } else {
        showToast("Erreur serveur", "error");
        console.error(err);
      }
    }
  };

  const handleEdit = (classe) => {
    setNom(classe.nom);
    setEditId(classe.id);
    setErrors({});
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette classe ?")) return;
    try {
      await api.delete(`/classes/${id}`);
      showToast("Classe supprimée", "success");
      fetchClasses();
    } catch (err) {
      showToast("Impossible de supprimer", "error");
      console.error(err);
    }
  };

  return (
    <DashboardLayout>
      <Toast show={toast.show} message={toast.message} type={toast.type} onClose={() => setToast({show:false})} />

      <h2 className="text-2xl font-bold mb-4">Gestion des Classes</h2>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Nom de la classe"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className="border p-2 flex-1"
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {editId ? "Modifier" : "Ajouter"}
        </button>
        {editId && (
          <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded">
            Annuler
          </button>
        )}
      </form>

      {errors.nom && <div className="text-red-600 mb-4">{errors.nom.join(", ")}</div>}

      {loading ? (
        <p>Chargement...</p>
      ) : (
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Nom</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.length === 0 && (
              <tr><td colSpan="3" className="p-4 text-center">Aucune classe</td></tr>
            )}
            {classes.map((classe) => (
              <tr key={classe.id}>
                <td className="border p-2">{classe.id}</td>
                <td className="border p-2">{classe.nom}</td>
                <td className="border p-2 flex gap-2">
                  <button onClick={() => handleEdit(classe)} className="bg-yellow-500 text-white px-3 py-1 rounded">✏️</button>
                  <button onClick={() => handleDelete(classe.id)} className="bg-red-600 text-white px-3 py-1 rounded">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}
