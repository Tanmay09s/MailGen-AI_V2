import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../utils/api";
import AuthShell from "../components/AuthShell";
import FormField from "../components/FormField";
import { EnvelopeIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      toast.success(data.message);
      setSent(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Reset password"
      title="Forgot your password?"
      subtitle="Enter the email on your account and we'll send a reset link."
      footer={
        <Link to="/login" className="font-semibold" style={{ color: "var(--airmail)" }}>
          Back to login
        </Link>
      }
    >
      {sent ? (
        <div className="text-center text-sm" style={{ color: "var(--ink-soft)" }}>
          If an account exists for <strong style={{ color: "var(--ink)" }}>{email}</strong>, a reset
          link is on its way. It's valid for 30 minutes.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormField
            label="Email address"
            icon={EnvelopeIcon}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
          >
            {loading ? "Sending…" : (
              <>
                Send reset link <ArrowRightIcon className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}
    </AuthShell>
  );
};

export default ForgotPassword;
