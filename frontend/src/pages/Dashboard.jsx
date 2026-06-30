import { BriefcaseBusiness, CheckSquare, CircleDollarSign, Target, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { dashboardApi } from "../api/resources.js";

const cards = [
  { key: "clients", label: "Clients", icon: Users },
  { key: "prospects", label: "Prospects", icon: BriefcaseBusiness },
  { key: "openOpportunities", label: "Opportunites en cours", icon: Target },
  { key: "potentialRevenue", label: "CA potentiel", icon: CircleDollarSign, money: true },
  { key: "tasksToday", label: "Taches aujourd'hui", icon: CheckSquare }
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    dashboardApi
      .stats()
      .then(({ data }) => setStats(data))
      .catch((err) => setError(err.response?.data?.message || "Dashboard indisponible"));
  }, []);

  return (
    <section className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">Vue d'ensemble de l'activite commerciale.</p>
      </div>
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          const value = stats ? stats[card.key] : "...";
          return (
            <article key={card.key} className="rounded-lg border border-line bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                <Icon className="text-brand" size={20} />
              </div>
              <p className="mt-4 text-2xl font-bold">
                {card.money && typeof value === "number" ? `${value.toLocaleString("fr-FR")} EUR` : value}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
