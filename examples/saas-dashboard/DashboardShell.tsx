import React, { useEffect, useRef, useState } from "react";

type Timeframe = "7d" | "30d" | "90d";

interface Metric {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
}

const METRICS_BY_RANGE: Record<Timeframe, Metric[]> = {
  "7d": [
    { label: "Active Users", value: "12,480", delta: "+8.2%", positive: true },
    { label: "MRR", value: "$48,920", delta: "+4.1%", positive: true },
    { label: "Churn Rate", value: "1.42%", delta: "-0.3%", positive: true },
    { label: "Avg. Response", value: "184ms", delta: "+12ms", positive: false },
  ],
  "30d": [
    { label: "Active Users", value: "41,210", delta: "+14.6%", positive: true },
    { label: "MRR", value: "$52,400", delta: "+11.3%", positive: true },
    { label: "Churn Rate", value: "1.28%", delta: "-0.5%", positive: true },
    { label: "Avg. Response", value: "172ms", delta: "-9ms", positive: true },
  ],
  "90d": [
    { label: "Active Users", value: "118,900", delta: "+29.4%", positive: true },
    { label: "MRR", value: "$61,150", delta: "+24.8%", positive: true },
    { label: "Churn Rate", value: "1.19%", delta: "-0.8%", positive: true },
    { label: "Avg. Response", value: "168ms", delta: "-18ms", positive: true },
  ],
};

const NAV_ITEMS = ["Overview", "Customers", "Billing", "Deployments", "Settings"] as const;

export function DashboardShell() {
  const [activeNav, setActiveNav] = useState<(typeof NAV_ITEMS)[number]>("Overview");
  const [timeframe, setTimeframe] = useState<Timeframe>("30d");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (mobileMenuOpen) {
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    }
  }, [mobileMenuOpen]);

  const closeDrawer = () => {
    setMobileMenuOpen(false);
    requestAnimationFrame(() => toggleBtnRef.current?.focus());
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const metrics = METRICS_BY_RANGE[timeframe];

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 lg:grid lg:grid-cols-[240px_1fr]">
      {/* Desktop Sidebar */}
      <aside
        aria-label="Sidebar"
        className="hidden border-r border-slate-200 bg-white p-4 lg:flex lg:flex-col lg:justify-between"
      >
        <div>
          <div className="mb-6 px-2 text-sm font-semibold tracking-tight text-slate-900">
            Acme Cloud
          </div>
          <nav aria-label="Primary" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = item === activeNav;
              return (
                <button
                  key={item}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => setActiveNav(item)}
                  className={`flex w-full items-center rounded-md px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="border-t border-slate-200 pt-3 text-xs text-slate-500">
          Workspace: Production
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50"
            aria-hidden="true"
            onClick={closeDrawer}
          />
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="relative z-10 flex h-dvh w-72 max-w-[85vw] flex-col justify-between bg-white p-4 shadow-xl"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-semibold">Acme Cloud</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={closeDrawer}
                  className="flex h-11 w-11 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
                >
                  ×
                </button>
              </div>
              <nav aria-label="Mobile Primary" className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-current={item === activeNav ? "page" : undefined}
                    onClick={() => {
                      setActiveNav(item);
                      closeDrawer();
                    }}
                    className={`flex min-h-11 w-full items-center rounded-md px-3 text-left text-sm font-medium ${
                      item === activeNav
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              ref={toggleBtnRef}
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-slate-700 lg:hidden"
            >
              ☰
            </button>
            <h1 className="text-base font-semibold tracking-tight sm:text-lg">{activeNav}</h1>
          </div>

          <div role="group" aria-label="Timeframe" className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5">
            {(["7d", "30d", "90d"] as const).map((range) => (
              <button
                key={range}
                type="button"
                aria-pressed={timeframe === range}
                onClick={() => setTimeframe(range)}
                className={`rounded px-2.5 py-1 text-xs font-medium uppercase transition-colors ${
                  timeframe === range
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6">
          <section
            aria-label="Key metrics"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {metrics.map((metric) => (
              <article
                key={metric.label}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <p className="text-xs font-medium text-slate-500">{metric.label}</p>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-semibold tracking-tight tabular-nums">
                    {metric.value}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium tabular-nums ${
                      metric.positive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {metric.delta}
                  </span>
                </div>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
