import { Link } from "react-router-dom";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import ThemeToggle from "./ThemeToggle";

const AuthShell = ({ eyebrow, title, subtitle, children, footer }) => {
  return (
    <div
      className="relative flex min-h-screen items-center justify-center px-6 py-16"
      style={{ background: "var(--paper)", color: "var(--ink)" }}
    >
      <div className="absolute right-6 top-6">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
            >
              <PaperAirplaneIcon className="h-4 w-4 -rotate-45" />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              MailGen AI
            </span>
          </Link>

          {eyebrow && (
            <div className="mt-6 font-mono-label text-xs uppercase" style={{ color: "var(--airmail)" }}>
              {eyebrow}
            </div>
          )}
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
          {subtitle && (
            <p className="mt-2 text-sm" style={{ color: "var(--ink-soft)" }}>
              {subtitle}
            </p>
          )}
        </div>

        <div className="surface p-8">{children}</div>

        {footer && <div className="mt-6 text-center text-sm">{footer}</div>}
      </div>
    </div>
  );
};

export default AuthShell;
