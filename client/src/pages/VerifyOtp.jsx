import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import AuthShell from "../components/AuthShell";
import { ShieldCheckIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const userId = location.state?.userId;
  const email = location.state?.email;

  if (!userId) {
    navigate("/signup");
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/verify-otp", { userId, otp });
      login(data);
      toast.success("Email verified successfully!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="One step left"
      title="Check your inbox"
      subtitle={`We sent a 6-digit code to ${email || "your email"}.`}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <ShieldCheckIcon
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2"
            style={{ color: "var(--ink-faint)" }}
          />
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            required
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="000000"
            className="w-full rounded-2xl border py-4 pl-12 pr-4 text-center font-mono text-2xl tracking-[0.5em] outline-none"
            style={{ background: "var(--paper)", borderColor: "var(--line)", color: "var(--ink)" }}
          />
        </div>

        <button
          type="submit"
          disabled={loading || otp.length !== 6}
          className="flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
          style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
        >
          {loading ? "Verifying…" : (
            <>
              Verify email <ArrowRightIcon className="h-4 w-4" />
            </>
          )}
        </button>

        <p className="text-center text-xs" style={{ color: "var(--ink-faint)" }}>
          Code expires in 10 minutes. Didn't get it? Check spam, or{" "}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="font-semibold underline"
            style={{ color: "var(--airmail)" }}
          >
            sign up again
          </button>{" "}
          to resend.
        </p>
      </form>
    </AuthShell>
  );
};

export default VerifyOtp;
