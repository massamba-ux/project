import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig"; // axios configuré pour ton API
import illustration from "../assets/login-illustration.svg"; // place ton SVG ici

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Illustration */}
      <div className="hidden md:flex w-1/2 items-center justify-center bg-purple-200">
        <img src={illustration} alt="Login Illustration" className="w-3/4 animate-fadeIn" />
      </div>

      {/* Formulaire */}
      <div className="flex flex-1 items-center justify-center bg-gray-100 p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-4 animate-slideUp"
        >
          <h2 className="text-2xl font-bold text-center text-gray-800">Connexion</h2>

          {error && <p className="text-red-500 text-center">{error}</p>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded hover:bg-purple-700 transition"
          >
            Se connecter
          </button>

          <p className="text-center text-gray-500">
            Pas encore de compte ?{" "}
            <span
              className="text-purple-600 hover:underline cursor-pointer"
              onClick={() => navigate("/register")}
            >
              S'inscrire
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
