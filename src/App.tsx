import { FormEvent, useState } from "react";
import quadEngineersLogo from "./assets/logos/quad-engineers.svg";
import { VERTICALS, type Vertical } from "./data/verticals";

const CONTACT_EMAIL = "hrishabh@quadengineers.online";

export default function App() {
  const [selectedVertical, setSelectedVertical] = useState<string>("Quad Techtronix");
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Stopgap until signups are stored: the visitor sends the request from their own email app.
  const waitlistMailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Early access: ${selectedVertical}`,
  )}&body=${encodeURIComponent(
    `Please add me to the early access list for ${selectedVertical}.\r\n\r\nMy email: ${email.trim()}`,
  )}`;

  const handleWaitlistSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    window.location.href = waitlistMailto;
    setSubmitted(true);
  };

  const openWaitlistFor = (vertical: Vertical) => {
    setSelectedVertical(vertical.name);
    setSubmitted(false);
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-20 border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-semibold tracking-[0.18em] uppercase text-white"
          >
            <img src={quadEngineersLogo} alt="" className="h-11 w-11 shrink-0" />
            <span className="sr-only sm:not-sr-only">Quad Engineers</span>
          </a>
          <nav className="flex items-center gap-6 text-sm text-neutral-400">
            <a href="#products" className="hover:text-white transition">
              Products
            </a>
            <a href="#waitlist" className="hover:text-white transition">
              Early Access
            </a>
            <a
              href="mailto:hrishabh@quadengineers.online"
              className="rounded-lg border border-neutral-700 px-3 py-1.5 text-neutral-200 hover:border-amber-400/70 hover:text-amber-300 transition"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="border-b border-neutral-800 py-20 sm:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-300">
            Now live · Prayagraj, India
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Semiconductors, careers, shared living, travel, and reading—under one roof.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            Quad Engineers is now live. Explore our six focused verticals, or request early access
            below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#products"
              className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-amber-300 transition"
            >
              Explore 6 Verticals
            </a>
            <a
              href="#waitlist"
              className="rounded-xl border border-neutral-800 bg-neutral-900 px-5 py-3 text-sm font-medium text-neutral-200 hover:border-neutral-700 transition"
            >
              Join Waitlist
            </a>
          </div>
        </section>

        <section id="products" className="py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-400">Ecosystem</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Products &amp; Verticals
              </h2>
            </div>
            <p className="text-sm text-neutral-400">Click any card to pre-select it for early access.</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VERTICALS.map((vertical) => (
              <div
                key={vertical.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 text-left transition hover:-translate-y-0.5 hover:border-amber-400/60 hover:bg-neutral-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-amber-300/90">
                      {vertical.category}
                    </span>
                    <span className="rounded-full border border-neutral-700/80 px-2.5 py-0.5 text-[11px] text-neutral-300">
                      {vertical.status}
                    </span>
                  </div>
                  <img src={vertical.logo} alt="" className="-ml-2 mt-4 h-20 w-20" />
                  <h3 className="mt-3 text-lg font-semibold text-white group-hover:text-amber-200 transition">
                    {vertical.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {vertical.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 text-xs font-medium">
                  {/* The button's ::after covers the card, so clicking anywhere else still requests access. */}
                  <button
                    type="button"
                    onClick={() => openWaitlistFor(vertical)}
                    aria-label={`Request access to ${vertical.name}`}
                    className="cursor-pointer py-2 text-neutral-300 group-hover:text-amber-300 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-amber-400"
                  >
                    Request access →
                  </button>
                  <a
                    href={vertical.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit the ${vertical.name} site`}
                    className="relative z-10 py-2 text-neutral-200 underline decoration-neutral-600 underline-offset-4 hover:text-amber-300"
                  >
                    Visit site
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="waitlist"
          className="my-6 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-8 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-400">Early Access</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Request early access</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Pick a vertical, enter your email, and send us the message we prepare for you. For partnerships or direct inquiries, write to{" "}
                <a
                  href="mailto:hrishabh@quadengineers.online"
                  className="text-neutral-200 underline decoration-neutral-600 hover:text-amber-300"
                >
                  hrishabh@quadengineers.online
                </a>
                .
              </p>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-sm text-emerald-200">
                <strong>One more step:</strong> press send in your email app to join the list for{" "}
                <strong>{selectedVertical}</strong>. Nothing opened?{" "}
                <a href={waitlistMailto} className="underline hover:text-white">
                  Try again
                </a>{" "}
                or write to {CONTACT_EMAIL}.
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="flex flex-col gap-3 sm:flex-row">
                <select
                  aria-label="Select vertical"
                  value={selectedVertical}
                  onChange={(e) => setSelectedVertical(e.target.value)}
                  className="rounded-xl border border-neutral-700 bg-neutral-950 px-3.5 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                >
                  {VERTICALS.map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </select>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="flex-1 rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-amber-300 transition"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-neutral-800 py-8 text-sm text-neutral-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <img src={quadEngineersLogo} alt="" className="h-10 w-10 shrink-0" />
            <span>
              <span className="font-medium text-neutral-200">Quad Engineers</span> · Prayagraj, India
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="mailto:hrishabh@quadengineers.online" className="hover:text-white">
              hrishabh@quadengineers.online
            </a>
            <a href="https://github.com/krhrishabh14" className="hover:text-white">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hrishabh-kumar-01b941282"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
