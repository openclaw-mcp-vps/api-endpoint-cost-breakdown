export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track which API endpoints<br />
          <span className="text-[#58a6ff]">cost you most</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Ingest your API logs, instantly see cost breakdowns per endpoint, and eliminate expensive patterns before they drain your budget.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Get Access — $15/mo
        </a>
        <div className="mt-14 rounded-xl border border-[#30363d] bg-[#161b22] p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#f85149]"></span>
            <span className="w-3 h-3 rounded-full bg-[#e3b341]"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950]"></span>
            <span className="ml-2 text-xs text-[#8b949e]">cost-dashboard.tsx</span>
          </div>
          <div className="space-y-2 text-sm font-mono">
            <div className="flex justify-between">
              <span className="text-[#79c0ff]">POST /api/v2/inference</span>
              <span className="text-[#f85149] font-bold">$312.40</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#79c0ff]">GET /api/v1/embeddings</span>
              <span className="text-[#e3b341] font-bold">$87.20</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#79c0ff]">POST /api/v1/completions</span>
              <span className="text-[#3fb950] font-bold">$24.60</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#79c0ff]">GET /api/v2/search</span>
              <span className="text-[#3fb950] font-bold">$9.10</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-xl border border-[#58a6ff] bg-[#161b22] p-8 text-center">
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] mb-6">Everything you need to monitor API costs</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited log ingestion via webhook or upload",
              "Per-endpoint cost breakdown dashboard",
              "Expensive pattern detection & alerts",
              "CSV & JSON export",
              "30-day log retention",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#3fb950] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start Tracking Costs
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How do I get my API logs in?",
              a: "Send logs via our webhook endpoint or upload CSV/JSON files directly from your dashboard. We support common formats from AWS, GCP, and custom APIs."
            },
            {
              q: "How is cost calculated per endpoint?",
              a: "We parse your logs for request count, latency, and any cost metadata you include. You can also configure per-request pricing rules to estimate costs automatically."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel anytime from your billing portal with no questions asked. Your data is available for export before cancellation."
            }
          ].map(({ q, a }) => (
            <div key={q} className="rounded-lg border border-[#30363d] bg-[#161b22] p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} API Endpoint Cost Breakdown. All rights reserved.
      </footer>
    </main>
  );
}
