import { Link } from "react-router-dom";
import { ArrowPathIcon, HomeIcon } from "@heroicons/react/24/outline";

const ErrorPage = ({ code, title, message, onRetry }) => (
  <div
    className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    style={{ background: "var(--paper)", color: "var(--ink)" }}
  >
    <span className="postmark flex h-20 w-20 items-center justify-center font-mono-label text-lg" style={{ color: "var(--stamp)" }}>
      {code}
    </span>
    <h1 className="font-display mt-6 text-3xl font-semibold tracking-tight">{title}</h1>
    <p className="mt-3 max-w-sm text-sm" style={{ color: "var(--ink-soft)" }}>{message}</p>

    <div className="mt-8 flex gap-3">
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
        >
          <ArrowPathIcon className="h-4 w-4" /> Try again
        </button>
      )}
      <Link
        to="/"
        className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
        style={{ border: "1px solid var(--line)", color: "var(--ink-soft)" }}
      >
        <HomeIcon className="h-4 w-4" /> Go home
      </Link>
    </div>
  </div>
);

export default ErrorPage;
