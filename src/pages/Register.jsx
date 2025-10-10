import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import illustration from "../assets/register-illustration.svg";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", password_confirmation: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/register", form);
      navigate("/");
    } catch (err) {
      setError("Erreur lors de l'inscription");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Illustration */}
      <div className="hidden md:flex w-1/2 items-center justify-center bg-purple-200">
        <img src={illustration} alt="Register Illustration" className="w-3/4 animate-fadeIn" />
      </div>

      {/* Formulaire */}
      <div className="flex flex-1 items-center justify-center bg-gray-100 p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-4 animate-slideUp"
        >
          <h2 className="text-2xl font-bold text-center text-gray-800">Inscription</h2>

          {error && <p className="text-red-500 text-center">{error}</p>}

          {["name", "email", "password", "password_confirmation"].map((field) => (
            <input
              key={field}
              type={field.includes("password") ? "password" : "text"}
              name={field}
              placeholder={field === "password_confirmation" ? "Confirmer le mot de passe" : field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          ))}

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-3 rounded hover:bg-green-600 transition"
          >
            S'inscrire
          </button>

          <p className="text-center text-gray-500">
            Déjà un compte ?{" "}
            <span
              className="text-purple-600 hover:underline cursor-pointer"
              onClick={() => navigate("/")}
            >
              Se connecter
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
