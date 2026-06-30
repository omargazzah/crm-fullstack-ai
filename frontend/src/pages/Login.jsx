import { LogIn } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "admin@crm.local", password: "Password123!" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await login(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Connexion impossible");
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-surface p-4">
      <form onSubmit={handleSubmit} className="grid w-full max-w-md gap-5 rounded-lg border border-line bg-white p-6 shadow-sm">
        <div>
          <p className="text-2xl font-bold">Connexion CRM</p>
          <p className="mt-1 text-sm text-slate-500">Accedez a votre espace commercial.</p>
        </div>
        {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}
        <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Input
          label="Mot de passe"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Button type="submit">
          <LogIn size={16} />
          Se connecter
        </Button>
        <Link className="text-center text-sm font-medium text-brand" to="/register">
          Creer un compte
        </Link>
      </form>
    </main>
  );
}
