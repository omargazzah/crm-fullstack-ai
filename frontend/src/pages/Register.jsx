import { UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import Select from "../components/ui/Select.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "SALES" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Inscription impossible");
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-surface p-4">
      <form onSubmit={handleSubmit} className="grid w-full max-w-md gap-5 rounded-lg border border-line bg-white p-6 shadow-sm">
        <div>
          <p className="text-2xl font-bold">Nouveau compte</p>
          <p className="mt-1 text-sm text-slate-500">Ajoutez un utilisateur CRM.</p>
        </div>
        {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}
        <Input label="Nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Input
          label="Mot de passe"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Select label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="SALES">Commercial</option>
          <option value="ADMIN">Admin</option>
        </Select>
        <Button type="submit">
          <UserPlus size={16} />
          Creer
        </Button>
        <Link className="text-center text-sm font-medium text-brand" to="/login">
          Deja un compte
        </Link>
      </form>
    </main>
  );
}
