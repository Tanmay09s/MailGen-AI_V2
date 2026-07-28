import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/ThemeToggle";
import useTypewriter from "../hooks/useTypewriter";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  PaperAirplaneIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";

/* ---------------------------------------------------------
   Data
--------------------------------------------------------- */

const MESSAGE_TYPES = [
  {
    code: "COLD EMAIL",
    title: "Cold email",
    copy: "A first message that reads like you already know why you're writing.",
  },
  {
    code: "FOLLOW-UP",
    title: "Follow-up",
    copy: "A nudge that adds a reason to reply, not just a reminder that you exist.",
  },
  {
    code: "LINKEDIN",
    title: "LinkedIn note",
    copy: "Short, specific, and built for the 300-character box you actually get.",
  },
];

const BENEFITS = [
  {
    title: "Tuned to the person",
    copy: "Feed it a name, a role, a company — the draft is written for that one recipient, not a template with blanks.",
  },
  {
    title: "Your tone, dialed in",
    copy: "Friendly, formal, persuasive, or something in between. Set it once per draft or save it as a default.",
  },
  {
    title: "Nothing gets lost",
    copy: "Every draft is saved to your history, searchable, and one click from being reused.",
  },
];

const STEPS = [
  {
    mark: "01",
    title: "Write the ask",
    copy: "Tell it who you're writing to and what you want from them. A sentence is enough.",
  },
  {
    mark: "02",
    title: "Pick a tone",
    copy: "Dial the tone, length, and formality until it sounds like you on a good day.",
  },
  {
    mark: "03",
    title: "Send it your way",
    copy: "Copy it, download it, or save it to your history and come back later.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I stopped rewriting the same cold email nine times. I write the ask, adjust the tone, and it's ready.",
    name: "Priya Nair",
    role: "Founder, early-stage SaaS",
  },
  {
    quote:
      "The follow-ups are the part I used to skip entirely. Now they actually go out.",
    name: "Marcus Webb",
    role: "Freelance developer",
  },
  {
    quote:
      "Recruiting outreach at volume without sounding like a mail merge. That's the whole pitch, and it holds up.",
    name: "Deepa Chandran",
    role: "Technical recruiter",
  },
];

const FAQS = [
  {
    q: "Is MailGen AI free to use?",
    a: "Yes. The core generator, tone controls, and campaign history are free. We built this to run entirely on free-tier infrastructure, and we're keeping it that way.",
  },
  {
    q: "Does it send the email for me?",
    a: "No — MailGen AI writes the draft. You copy it, download it, or paste it into your own inbox before it goes anywhere. Nothing sends without you.",
  },
  {
    q: "Can I edit a draft before using it?",
    a: "Always. Every generation is a starting point. Regenerate it, nudge the tone, or edit the text directly once it's on the page.",
  },
  {
    q: "What happens to the messages I generate?",
    a: "They're saved to your private campaign history so you can search, revisit, or duplicate them later. Nobody else can see them.",
  },
];

/* ---------------------------------------------------------
   Hero compose card — the signature element
--------------------------------------------------------- */

const SAMPLE_BODY =
  "Saw your team shipped the new billing flow last week — the usage-based pricing switch is a hard problem to get right.\n\nI help infra teams cut onboarding time for exactly that kind of migration. Worth 15 minutes Thursday?";

const ComposeCard = () => {
  const [stamped, setStamped] = useState(false);
  const { output, done } = useTypewriter(SAMPLE_BODY, {
    speed: 18,
    startDelay: 600,
    onDone: () => setTimeout(() => setStamped(true), 350),
  });

  return (
    <div className="relative w-full max-w-md">
      <div className="airmail-edge absolute -inset-1 rounded-[22px] opacity-70" aria-hidden="true" />
      <div
        className="surface relative overflow-hidden p-6"
        style={{ borderRadius: "var(--radius-lg)" }}
      >
        <div
          className="flex items-center justify-between border-b pb-3 text-xs font-mono-label uppercase"
          style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}
        >
          <span>New draft</span>
          <span>Cold email</span>
        </div>

        <div className="mt-4 space-y-2 text-sm" style={{ color: "var(--ink-soft)" }}>
          <div className="flex gap-2">
            <span className="w-14 shrink-0 font-mono-label" style={{ color: "var(--ink-faint)" }}>To</span>
            <span>hiring@acme.dev</span>
          </div>
          <div className="flex gap-2">
            <span className="w-14 shrink-0 font-mono-label" style={{ color: "var(--ink-faint)" }}>Subject</span>
            <span>Your billing migration, made faster</span>
          </div>
        </div>

        <div
          className="mt-4 min-h-[128px] whitespace-pre-line border-t pt-4 font-mono text-[13px] leading-relaxed"
          style={{ borderColor: "var(--line)", color: "var(--ink)" }}
        >
          {output}
          {!done && <span className="animate-pulse">▍</span>}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span
            className="text-xs font-mono-label uppercase transition-colors"
            style={{ color: stamped ? "var(--sent)" : "var(--draft)" }}
          >
            {stamped ? "Ready to send" : "Draft"}
          </span>

          <AnimatePresence>
            {stamped && (
              <motion.div
                initial={{ scale: 2.2, rotate: -18, opacity: 0 }}
                animate={{ scale: 1, rotate: -12, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
                className="postmark flex h-16 w-16 items-center justify-center text-center text-[10px] font-mono-label uppercase leading-tight"
                style={{ color: "var(--stamp)" }}
              >
                Sent<br />via<br />MailGen
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------
   Small building blocks
--------------------------------------------------------- */

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const SectionLabel = ({ children }) => (
  <span
    className="font-mono-label text-xs uppercase"
    style={{ color: "var(--airmail)" }}
  >
    {children}
  </span>
);

/* ---------------------------------------------------------
   Page
--------------------------------------------------------- */

const LandingPage = () => {
  const { user } = useAuth();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div style={{ background: "var(--paper)", color: "var(--ink)" }} className="min-h-screen">
      {/* Nav */}
      <nav
        className="glass fixed top-0 left-0 z-50 w-full"
        style={{ borderBottom: "1px solid var(--line)" }}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full"
              style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
            >
              <PaperAirplaneIcon className="h-4 w-4 -rotate-45" />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              MailGen AI
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#product" className="text-sm" style={{ color: "var(--ink-soft)" }}>Product</a>
            <a href="#how-it-works" className="text-sm" style={{ color: "var(--ink-soft)" }}>How it works</a>
            <a href="#pricing" className="text-sm" style={{ color: "var(--ink-soft)" }}>Pricing</a>
            <a href="#faq" className="text-sm" style={{ color: "var(--ink-soft)" }}>FAQ</a>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            {user ? (
              <Link
                to="/dashboard"
                className="rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.03]"
                style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden text-sm font-medium sm:inline" style={{ color: "var(--ink-soft)" }}>
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.03]"
                  style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
                >
                  Get started free
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="product" className="mx-auto max-w-7xl px-6 pt-40 pb-24 lg:px-8 lg:pt-48">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionLabel>AI outreach — typed, stamped, sent</SectionLabel>
            <h1 className="font-display mt-4 text-5xl font-semibold leading-[1.08] tracking-tight lg:text-6xl">
              Outreach that reads
              <br />
              like you wrote it.
            </h1>
            <p className="mt-6 max-w-md text-lg" style={{ color: "var(--ink-soft)" }}>
              MailGen AI drafts cold emails, subject lines, LinkedIn notes, and
              follow-ups tuned to the person you're writing to — then gets out
              of your way.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to={user ? "/dashboard" : "/signup"}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03]"
                style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
              >
                {user ? "Go to dashboard" : "Get started free"}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="text-sm font-medium underline-offset-4 hover:underline"
                style={{ color: "var(--ink-soft)" }}
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <ComposeCard />
          </div>
        </div>
      </section>

      {/* Message types */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <SectionLabel>What it writes</SectionLabel>
          <h2 className="font-display mt-3 max-w-xl text-3xl font-semibold tracking-tight lg:text-4xl">
            Three ways to reach someone.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {MESSAGE_TYPES.map((m, i) => (
            <Reveal key={m.code} delay={i * 0.08}>
              <div className="surface h-full p-7">
                <span
                  className="postmark inline-flex px-3 py-1 text-[11px] font-mono-label uppercase"
                  style={{ color: "var(--airmail)" }}
                >
                  {m.code}
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  {m.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="p-7">
                <SparklesIcon className="h-5 w-5" style={{ color: "var(--stamp)" }} />
                <h3 className="mt-4 text-base font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  {b.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <SectionLabel>How it works</SectionLabel>
          <h2 className="font-display mt-3 max-w-xl text-3xl font-semibold tracking-tight lg:text-4xl">
            Three steps, no blank page.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.mark} delay={i * 0.1}>
              <div
                className="postmark mb-5 flex h-14 w-14 items-center justify-center font-mono-label text-sm"
                style={{ color: "var(--stamp)" }}
              >
                {s.mark}
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                {s.copy}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20 lg:px-8" style={{ background: "var(--paper-raised)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel>From people sending mail</SectionLabel>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <div className="surface h-full p-7">
                  <p className="text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
                    “{t.quote}”
                  </p>
                  <div className="mt-6 text-sm font-semibold">{t.name}</div>
                  <div className="text-xs" style={{ color: "var(--ink-faint)" }}>{t.role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-3xl px-6 py-20 text-center lg:px-8">
        <Reveal>
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight lg:text-4xl">
            Free while you're finding your voice.
          </h2>
          <div className="surface mx-auto mt-10 max-w-sm p-8 text-left">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-semibold">$0</span>
              <span className="text-sm" style={{ color: "var(--ink-faint)" }}>/ month</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Unlimited drafts across all message types",
                "Tone, length, and industry controls",
                "Searchable campaign history",
                "Copy, download, and save",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2" style={{ color: "var(--ink-soft)" }}>
                  <CheckBadgeIcon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--sent)" }} />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to={user ? "/dashboard" : "/signup"}
              className="mt-8 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]"
              style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
            >
              {user ? "Go to dashboard" : "Get started free"}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
        <Reveal>
          <SectionLabel>Questions</SectionLabel>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight lg:text-4xl">
            Before you write your first draft.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y" style={{ borderColor: "var(--line)" }}>
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <div key={f.q} style={{ borderColor: "var(--line)" }} className="border-t first:border-t-0">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between py-5 text-left"
                >
                  <span className="font-medium">{f.q}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                    style={{ color: "var(--ink-faint)" }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <Reveal>
          <div className="airmail-edge relative overflow-hidden rounded-[24px] p-1">
            <div
              className="rounded-[20px] px-8 py-14 text-center"
              style={{ background: "var(--paper-raised)" }}
            >
              <h2 className="font-display text-3xl font-semibold tracking-tight lg:text-4xl">
                Stop staring at a blank compose window.
              </h2>
              <Link
                to={user ? "/dashboard" : "/signup"}
                className="mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03]"
                style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
              >
                {user ? "Go to dashboard" : "Get started free"}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--line)" }}>
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ background: "var(--airmail)", color: "var(--airmail-ink)" }}
                >
                  <PaperAirplaneIcon className="h-3.5 w-3.5 -rotate-45" />
                </span>
                <span className="font-display text-lg font-semibold">MailGen AI</span>
              </div>
              <p className="mt-4 text-sm" style={{ color: "var(--ink-faint)" }}>
                Outreach drafted for the person you're actually writing to.
              </p>
            </div>

            <div>
              <div className="font-mono-label text-xs uppercase" style={{ color: "var(--ink-faint)" }}>Product</div>
              <ul className="mt-4 space-y-2 text-sm" style={{ color: "var(--ink-soft)" }}>
                <li><a href="#product">Features</a></li>
                <li><a href="#how-it-works">How it works</a></li>
                <li><a href="#pricing">Pricing</a></li>
              </ul>
            </div>

            <div>
              <div className="font-mono-label text-xs uppercase" style={{ color: "var(--ink-faint)" }}>Company</div>
              <ul className="mt-4 space-y-2 text-sm" style={{ color: "var(--ink-soft)" }}>
                <li><a href="#faq">FAQ</a></li>
                <li><Link to="/signup">Get started</Link></li>
                <li><Link to="/login">Log in</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono-label text-xs uppercase" style={{ color: "var(--ink-faint)" }}>Contact</div>
              <ul className="mt-4 space-y-2 text-sm" style={{ color: "var(--ink-soft)" }}>
                <li>hello@mailgen.ai</li>
              </ul>
            </div>
          </div>

          <div
            className="mt-12 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
            style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}
          >
            <span>© {new Date().getFullYear()} MailGen AI. All rights reserved.</span>
            <span>Built for free-tier hosting, on purpose.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
