import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BarChart3,
  BookOpen,
  Calendar,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Settings,
  UserCheck,
  Users,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navByRole = {
  student: [
    { to: "/student", label: "Dashboard", icon: LayoutDashboard },
    { to: "/student", label: "Directory", icon: Users },
    { to: "/student", label: "Schedule", icon: Calendar },
    { to: "/student", label: "Knowledge Base", icon: BookOpen },
  ],
  counsellor: [
    { to: "/counsellor", label: "Dashboard", icon: LayoutDashboard },
    { to: "/counsellor", label: "Sessions", icon: Calendar },
    { to: "/counsellor", label: "Availability", icon: UserCheck },
    { to: "/counsellor", label: "Resources", icon: BookOpen },
  ],
  admin: [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin", label: "Manage Counsellors", icon: UserCheck },
    { to: "/admin", label: "Manage Students", icon: Users },
    { to: "/admin", label: "Sessions", icon: Calendar },
    { to: "/admin", label: "Resource Hub", icon: BookOpen },
    { to: "/admin", label: "Reports", icon: BarChart3 },
  ],
};

const roleLabels = {
  student: "Student Account",
  counsellor: "Peer Counsellor",
  admin: "Administrator",
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = navByRole[user.role] || [];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = user.fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="flex w-64 shrink-0 flex-col border-r border-primary/10 bg-white">
        <div className="border-b border-primary/10 px-6 py-5">
          <div className="flex items-center gap-2 font-heading text-lg font-bold text-primary-dark">
            <MessageCircle className="h-5 w-5 text-primary" />
            PeerPoint
          </div>
          {user.role === "admin" && (
            <span className="mt-2 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-primary">
              Admin Panel
            </span>
          )}
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 ${
                    isActive
                      ? "bg-primary/10 text-primary-dark"
                      : "text-dark-surface/70 hover:bg-primary/5 hover:text-primary-dark"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-primary/10 px-3 py-4">
          <NavLink
            to="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-dark-surface/70 transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 hover:bg-primary/5 hover:text-primary-dark"
          >
            <Settings className="h-4 w-4" />
            Settings
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-danger transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 hover:bg-danger/10"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>

          <div className="flex items-center gap-3 rounded-xl bg-primary/5 px-3 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-dark-surface">
                {user.fullName}
              </p>
              <p className="truncate text-xs text-dark-surface/60">
                {roleLabels[user.role]}
              </p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}
