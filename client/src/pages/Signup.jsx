import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../utils/api";
import AuthShell from "../components/AuthShell";
import FormField from "../components/FormField";
import { UserIcon, EnvelopeIcon, PhoneIcon, LockClosedIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", { name, email, phone, password });
      toast.success(data.message);
      navigate("/verify-otp", { state: { userId: data.userId, email, phone } });
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Get started"
      title="Create your account"
      subtitle="Free forever. No card required."
      footer={
        <>
          <span style={{ color: "var(--ink-faint)" }}>Already have an account? </span>
          <Link to="/login" className="font-semibold" style={{ color: "var(--airmail)" }}>
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <FormField
          label="Full name"
          icon={UserIcon}
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jordan Alvarez"
        />
        <FormField
          label="Email address"
          icon={EnvelopeIcon}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
        />
        <FormField
          label="Phone number"
          icon={PhoneIcon}
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+1 555 555 0100"
        />
        <FormField
          label="Password"
          icon={LockClosedIcon}
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 6 characters"
        />

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
          style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
        >
          {loading ? "Creating account…" : (
            <>
              Create free account <ArrowRightIcon className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
};

export default Signup;
