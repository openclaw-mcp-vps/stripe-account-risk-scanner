export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Stripe Risk Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop Stripe Suspensions<br />
          <span className="text-[#58a6ff]">Before They Happen</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your Stripe account and get an instant risk score. We surface hidden compliance gaps, dispute patterns, and velocity anomalies that trigger suspensions — with clear fixes.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Risk Scan — $39/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">Cancel anytime. No Stripe data stored.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Risk Score', desc: 'Composite score across 12 suspension triggers unique to your account.' },
            { title: 'Dispute Analysis', desc: 'Chargeback ratios, patterns, and thresholds compared to Stripe limits.' },
            { title: 'Actionable Fixes', desc: 'Prioritized recommendations to reduce risk before Stripe acts.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-semibold mb-2">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-xs font-bold uppercase tracking-widest text-[#58a6ff] mb-3">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$39</div>
          <div className="text-[#8b949e] text-sm mb-6">per month · cancel anytime</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              'Full account risk scan on demand',
              'Dispute & chargeback ratio tracking',
              'Velocity & fraud pattern detection',
              'Compliance gap checklist',
              'Weekly automated re-scans',
              'Email alerts on risk spikes',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-5">
          {[
            {
              q: 'How does the risk scanner connect to Stripe?',
              a: 'You provide a restricted Stripe API key with read-only access. We never store your key or transaction data — analysis runs in-session and results are displayed instantly.',
            },
            {
              q: 'What suspension triggers do you check?',
              a: 'We check 12 factors including chargeback ratios, refund rates, velocity spikes, high-risk MCC codes, missing business details, and policy compliance gaps that Stripe flags internally.',
            },
            {
              q: 'Can this guarantee my account won\'t be suspended?',
              a: 'No tool can guarantee that, but catching and fixing risk factors early dramatically reduces the chance. Most suspensions follow patterns that are detectable weeks in advance.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Stripe Risk Scanner. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  )
}
