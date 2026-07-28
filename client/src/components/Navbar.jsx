import { useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import { ArrowLeftOnRectangleIcon } from "@heroicons/react/24/outline";

const TITLES = {
  "/dashboard": ["Dashboard", "Generate your next AI-powered outreach campaign."],
  "/history": ["History", "Search, revisit, and manage your past campaigns."],
  "/profile": ["Profile", "Manage your account and preferences."],
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [title, description] = TITLES[location.pathname] || ["MailGen AI", "Welcome back."];

  return (
    <header
      className="glass sticky top-0 z-30 flex h-18 items-center justify-between px-6 py-4 lg:px-8"
      style={{ borderBottom: "1px solid var(--line)" }}
    >
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight">{title}</h2>
        <p className="hidden text-sm sm:block" style={{ color: "var(--ink-faint)" }}>
          {description}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Link
          to="/profile"
          className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-medium sm:flex"
          style={{ border: "1px solid var(--line)", color: "var(--ink-soft)" }}
        >
          {user?.name || "User"}
        </Link>
        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-transform hover:scale-[1.02]"
          style={{ background: "var(--stamp)", color: "#fff" }}
        >
          <ArrowLeftOnRectangleIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
