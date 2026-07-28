import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  ClockIcon,
  UserCircleIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  { name: "Dashboard", icon: HomeIcon, path: "/dashboard" },
  { name: "History", icon: ClockIcon, path: "/history" },
  { name: "Profile", icon: UserCircleIcon, path: "/profile" },
];

const Sidebar = () => {
  return (
    <aside
      className="hidden w-64 flex-col md:flex"
      style={{ borderRight: "1px solid var(--line)", background: "var(--paper-raised)" }}
    >
      <div className="flex h-18 items-center gap-2.5 px-6 py-5" style={{ borderBottom: "1px solid var(--line)" }}>
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full"
          style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
        >
          <PaperAirplaneIcon className="h-4 w-4 -rotate-45" />
        </span>
        <span className="font-display text-lg font-semibold tracking-tight">MailGen AI</span>
      </div>

      <nav className="flex-1 px-4 py-6">
        <p
          className="mb-3 px-3 font-mono-label text-[10px] uppercase"
          style={{ color: "var(--ink-faint)" }}
        >
          Navigation
        </p>
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "" : "hover:opacity-80"
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? "var(--airmail)" : "transparent",
                color: isActive ? "var(--airmail-ink)" : "var(--ink-soft)",
              })}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="p-4">
        <div className="surface p-5">
          <span className="postmark inline-flex px-2.5 py-1 text-[10px] font-mono-label uppercase" style={{ color: "var(--airmail)" }}>
            Free plan
          </span>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Unlimited campaigns, always free.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
