import {
  Building2,
  CheckSquare,
  LayoutDashboard,
  LogOut,
  NotebookText,
  Target,
  Users
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../ui/Button.jsx";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/contacts", label: "Contacts", icon: Users },
  { to: "/companies", label: "Entreprises", icon: Building2 },
  { to: "/opportunities", label: "Opportunites", icon: Target },
  { to: "/tasks", label: "Taches", icon: CheckSquare },
  { to: "/notes", label: "Notes", icon: NotebookText }
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-surface text-ink lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-line bg-white lg:min-h-screen lg:border-b-0 lg:border-r">
        <div className="flex h-16 items-center justify-between px-5 lg:h-20">
          <div>
            <p className="text-lg font-bold">CRM</p>
            <p className="text-xs text-slate-500">{user?.role}</p>
          </div>
          <Button variant="secondary" className="lg:hidden" onClick={handleLogout}>
            <LogOut size={16} />
          </Button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:grid lg:px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex min-h-10 items-center gap-3 rounded-md px-3 text-sm font-medium ${
                    isActive ? "bg-blue-50 text-brand" : "text-slate-600 hover:bg-slate-50"
                  }`
                }
              >
                <Icon size={18} />
                <span className="whitespace-nowrap">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="hidden p-4 lg:block">
          <Button variant="secondary" className="w-full" onClick={handleLogout}>
            <LogOut size={16} />
            Deconnexion
          </Button>
        </div>
      </aside>
      <main className="min-w-0 p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}
