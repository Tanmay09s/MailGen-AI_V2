import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import {
  ClipboardDocumentIcon,
  CheckIcon,
  SparklesIcon,
  PaperAirplaneIcon,
  ArrowPathIcon,
  ArrowDownTrayIcon,
  ChartBarIcon,
  ClockIcon,
  FolderIcon,
} from "@heroicons/react/24/outline";

const TONES = ["Friendly", "Professional", "Formal", "Persuasive", "Sales", "Recruiting", "Networking"];
const LENGTHS = ["Short", "Medium", "Long"];
const INDUSTRIES = ["Technology", "Finance", "Healthcare", "Marketing", "Education", "Startup / General"];

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="surface flex items-center gap-4 p-5">
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
      style={{ background: "color-mix(in srgb, var(--airmail) 12%, transparent)", color: "var(--airmail)" }}
    >
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <div className="font-display text-2xl font-semibold">{value}</div>
      <div className="text-xs" style={{ color: "var(--ink-faint)" }}>{label}</div>
    </div>
  </div>
);

const ResultCard = ({ title, content, type, copied, onCopy }) => (
  <div className="surface mb-4 p-6">
    <div className="mb-3 flex items-center justify-between">
      <h3 className="text-sm font-semibold">{title}</h3>
      <button
        onClick={() => onCopy(content, type)}
        className="rounded-lg p-2 transition hover:opacity-70"
        style={{ color: "var(--ink-faint)" }}
        aria-label={`Copy ${title}`}
      >
        {copied === type ? (
          <CheckIcon className="h-4 w-4" style={{ color: "var(--sent)" }} />
        ) : (
          <ClipboardDocumentIcon className="h-4 w-4" />
        )}
      </button>
    </div>
    <div className="rounded-xl p-4" style={{ background: "var(--paper)" }}>
      <p className="whitespace-pre-wrap text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
        {content}
      </p>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  const [industry, setIndustry] = useState("Technology");
  const [creativity, setCreativity] = useState(50);
  const [professionality, setProfessionality] = useState(70);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState("");
  const [stats, setStats] = useState({ total: 0, favorites: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [{ data: all }, { data: favs }] = await Promise.all([
          api.get("/ai/history", { params: { limit: 1 } }),
          api.get("/ai/history", { params: { limit: 1, filter: "favorites" } }),
        ]);
        setStats({ total: all.total || 0, favorites: favs.total || 0 });
      } catch {
        // Non-critical — dashboard still works without stats
      }
    })();
  }, []);

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.post("/ai/generate-email", {
        prompt,
        options: { tone, length, industry, creativity, professionality },
      });
      setResult(data);
      setStats((s) => ({ ...s, total: s.total + 1 }));
      toast.success("Draft ready");
    } catch {
      toast.error("Failed to generate. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generate();
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(""), 1800);
  };

  const downloadResult = () => {
    if (!result) return;
    const content = `Subject: ${result.subject}\n\n--- Cold Email ---\n${result.emailBody}\n\n--- LinkedIn DM ---\n${result.linkedInDM}\n\n--- Follow-up Email ---\n${result.followUpEmail}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mailgen-campaign.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full">
      <h1 className="font-display text-2xl font-semibold">
        {user?.name ? `Hey, ${user.name.split(" ")[0]}.` : "Hey there."}
      </h1>
      <p className="mt-1 text-sm" style={{ color: "var(--ink-faint)" }}>
        Write the ask below, and pick a tone to match the moment.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <StatCard icon={FolderIcon} label="Campaigns generated" value={stats.total} />
        <StatCard icon={ChartBarIcon} label="Favorited" value={stats.favorites} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        {/* Left: generator form */}
        <div className="lg:col-span-2">
          <div className="surface p-6">
            <div className="mb-5 flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full"
                style={{ background: "color-mix(in srgb, var(--airmail) 12%, transparent)", color: "var(--airmail)" }}
              >
                <SparklesIcon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold">New campaign</h2>
                <p className="text-xs" style={{ color: "var(--ink-faint)" }}>Describe who you're writing to</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium" style={{ color: "var(--ink-soft)" }}>
                  What's the ask?
                </label>
                <textarea
                  rows={6}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. Cold email to a marketing director at a mid-size SaaS company, offering an AI tool that improves retention by 20%."
                  className="w-full resize-none rounded-2xl border p-4 text-sm outline-none transition"
                  style={{ background: "var(--paper)", borderColor: "var(--line)", color: "var(--ink)" }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase" style={{ color: "var(--ink-faint)" }}>Tone</label>
                  <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full rounded-xl border p-2.5 text-sm" style={{ background: "var(--paper)", borderColor: "var(--line)", color: "var(--ink)" }}>
                    {TONES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase" style={{ color: "var(--ink-faint)" }}>Length</label>
                  <select value={length} onChange={(e) => setLength(e.target.value)} className="w-full rounded-xl border p-2.5 text-sm" style={{ background: "var(--paper)", borderColor: "var(--line)", color: "var(--ink)" }}>
                    {LENGTHS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase" style={{ color: "var(--ink-faint)" }}>Industry</label>
                <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="w-full rounded-xl border p-2.5 text-sm" style={{ background: "var(--paper)", borderColor: "var(--line)", color: "var(--ink)" }}>
                  {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
                </select>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs font-medium uppercase" style={{ color: "var(--ink-faint)" }}>
                  <span>Creativity</span><span>{creativity}</span>
                </div>
                <input type="range" min={0} max={100} value={creativity} onChange={(e) => setCreativity(Number(e.target.value))} className="w-full" style={{ accentColor: "var(--airmail)" }} />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs font-medium uppercase" style={{ color: "var(--ink-faint)" }}>
                  <span>Formality</span><span>{professionality}</span>
                </div>
                <input type="range" min={0} max={100} value={professionality} onChange={(e) => setProfessionality(Number(e.target.value))} className="w-full" style={{ accentColor: "var(--airmail)" }} />
              </div>

              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
              >
                {loading ? "Drafting…" : (
                  <>
                    <PaperAirplaneIcon className="h-4 w-4" /> Generate
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right: results */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="space-y-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="surface h-32 animate-pulse p-6" style={{ background: "var(--paper-raised)" }}>
                  <div className="h-4 w-1/3 rounded" style={{ background: "var(--line)" }} />
                  <div className="mt-4 h-3 w-full rounded" style={{ background: "var(--line)" }} />
                  <div className="mt-2 h-3 w-2/3 rounded" style={{ background: "var(--line)" }} />
                </div>
              ))}
            </div>
          ) : result ? (
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">Your draft</h2>
                <div className="flex gap-2">
                  <button onClick={generate} className="postmark flex items-center gap-1.5 px-3 py-1.5 text-xs" style={{ color: "var(--airmail)" }}>
                    <ArrowPathIcon className="h-3.5 w-3.5" /> Regenerate
                  </button>
                  <button onClick={downloadResult} className="postmark flex items-center gap-1.5 px-3 py-1.5 text-xs" style={{ color: "var(--sent)" }}>
                    <ArrowDownTrayIcon className="h-3.5 w-3.5" /> Download
                  </button>
                </div>
              </div>

              <ResultCard title="Subject line" content={result.subject} type="subject" copied={copied} onCopy={copyToClipboard} />
              <ResultCard title="Cold email" content={result.emailBody} type="email" copied={copied} onCopy={copyToClipboard} />
              <ResultCard title="LinkedIn DM" content={result.linkedInDM} type="linkedin" copied={copied} onCopy={copyToClipboard} />
              <ResultCard title="Follow-up email" content={result.followUpEmail} type="followup" copied={copied} onCopy={copyToClipboard} />
            </div>
          ) : (
            <div className="surface flex h-full min-h-[520px] flex-col items-center justify-center p-10 text-center" style={{ borderStyle: "dashed" }}>
              <div
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-full"
                style={{ background: "color-mix(in srgb, var(--airmail) 12%, transparent)", color: "var(--airmail)" }}
              >
                <ClockIcon className="h-7 w-7" />
              </div>
              <h2 className="font-display text-xl font-semibold">Nothing drafted yet</h2>
              <p className="mt-2 max-w-sm text-sm" style={{ color: "var(--ink-faint)" }}>
                Fill in the ask on the left and generate a subject line, cold email, LinkedIn DM, and follow-up in one pass.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
