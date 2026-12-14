import type { Metadata } from 'next';
import Link from 'next/link';
import GoldDivider from '@/components/GoldDivider';
import ScrollAnimations from '@/components/ScrollAnimations';
import LogoWatermark from '@/components/LogoWatermark';

export const metadata: Metadata = {
  title: 'Online Coaching Prices – Activated by AJ',
  description:
    'Online coaching rates for padel, tennis, pickleball and beach tennis, wherever you are. No lock-in contracts.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    images: [{ url: '/og-activated.png', width: 1200, height: 630, alt: 'Activated: tennis, padel, pickleball and web design, online worldwide' }],
    title: 'Online Coaching Prices – Activated by AJ',
    description: 'Online coaching rates for padel, tennis, pickleball and beach tennis, wherever you are. No lock-in contracts.',
    url: '/pricing',
  },
};

const lessonRates = [
  { duration: '30 mins', players: '1 player' },
  { duration: '45 mins', players: '1 player' },
  { duration: '45 mins', players: '2 players' },
  { duration: '60 mins', players: '1 player' },
  { duration: '60 mins', players: '2 players' },
  { duration: '60 mins', players: '3 players' },
  { duration: '60 mins', players: '4 players' },
];

export default function Pricing() {
  return (
    <>
      <ScrollAnimations />

      {/* ── HERO ── */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: 'var(--background)' }}
      >
        <div
          className="absolute top-20 right-0 w-80 h-80 opacity-10 blur-3xl pointer-events-none rounded-full"
          style={{ background: 'var(--brand-gold)' }}
        />
        <LogoWatermark size={600} opacity={0.05} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center" style={{ zIndex: 1 }} data-animate="fade-up">
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-gold)' }}>
            Investment
          </p>
          <h1 className="text-5xl sm:text-7xl font-black text-white mb-6" style={{ letterSpacing: '-0.03em' }}>
            PRICING
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            No lock-in contracts. Online coaching across all sports. Contact us for current rates.
          </p>
        </div>
      </section>

      <GoldDivider />

      {/* ── PRIVATE LESSON RATES ── */}
      <section className="section-padding" style={{ background: 'var(--background)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10" data-animate="fade-up">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-gold)' }}>
              Rates
            </p>
            <h2 className="text-3xl font-black text-white mb-3" style={{ letterSpacing: '-0.02em' }}>
              ONLINE SESSION RATES
            </h2>
            <p className="text-gray-400 text-sm">
              Live video sessions. Applies across Tennis, Padel, Pickleball and Beach Sports.
            </p>
          </div>

          {/* Rate table — desktop */}
          <div className="hidden sm:block rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }} data-animate="fade-up">
            <div
              className="grid grid-cols-3 px-6 py-4 text-xs font-bold uppercase tracking-widest"
              style={{ background: 'var(--surface-2)', color: 'var(--brand-gold)' }}
            >
              <span>Duration</span>
              <span>Players</span>
              <span>Rate</span>
            </div>
            {lessonRates.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-3 px-6 py-4 items-center transition-colors duration-150"
                style={{
                  background: i % 2 === 0 ? 'var(--surface)' : 'var(--background)',
                  borderTop: '1px solid var(--border)',
                }}
              >
                <span className="font-bold text-white text-sm">{row.duration}</span>
                <span className="text-gray-400 text-sm">{row.players}</span>
                <span className="font-bold text-sm" style={{ color: 'var(--brand-gold)' }}>Contact for Rates</span>
              </div>
            ))}
          </div>

          {/* Rate cards — mobile */}
          <div className="sm:hidden space-y-3">
            {lessonRates.map((row, i) => (
              <div
                key={i}
                className="rounded-2xl p-4"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-white text-sm">{row.duration} · {row.players}</span>
                  <span className="font-bold text-xs" style={{ color: 'var(--brand-gold)' }}>Contact for Rates</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ── PROGRAMS & PACKAGES ── */}
      <section className="section-padding relative overflow-hidden" style={{ background: 'var(--surface)' }}>
        <LogoWatermark size={600} opacity={0.05} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6" style={{ zIndex: 1 }}>
          <div className="text-center mb-10" data-animate="fade-up">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-gold)' }}>
              More Options
            </p>
            <h2 className="text-3xl font-black text-white" style={{ letterSpacing: '-0.02em' }}>
              PROGRAMS &amp; PACKAGES
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {/* Fitness & Diet Programs */}
            <Link
              href="/contact"
              className="block group"
              data-animate="slide-left"
            >
              <div
                className="card card-gold p-8 flex flex-col h-full transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-[0_0_24px_rgba(232,244,253,0.2)]"
                style={{ background: 'var(--background)', border: '1px solid var(--border)' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 flex-shrink-0"
                  style={{ background: 'rgba(74,127,165,0.12)', border: '1px solid rgba(74,127,165,0.25)' }}
                >
                  <svg width="20" height="20" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--brand-gold)' }}>
                    <rect x="2" y="17" width="5" height="10" rx="1.5" /><rect x="7" y="19" width="4" height="6" rx="1" />
                    <line x1="11" y1="22" x2="33" y2="22" /><rect x="33" y="19" width="4" height="6" rx="1" />
                    <rect x="37" y="17" width="5" height="10" rx="1.5" /><rect x="0" y="15" width="3" height="14" rx="1.5" />
                    <rect x="41" y="15" width="3" height="14" rx="1.5" />
                  </svg>
                </div>
                <h3 className="font-black text-white text-lg mb-2">Custom Fitness &amp; Diet Programs</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                  Receive a fully personalised fitness and nutrition plan built around your goals, lifestyle, and sport.
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-black text-white">Pricing on Application</span>
                </div>
              </div>
            </Link>

            {/* Monthly Coaching Packages — Popular */}
            <Link
              href="/contact"
              className="block group"
              data-animate="slide-right"
            >
              <div
                className="card p-8 flex flex-col relative overflow-hidden h-full transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-[0_0_32px_rgba(232,244,253,0.3)]"
                style={{
                  background: 'var(--surface-2)',
                  border: '2px solid var(--brand-gold)',
                }}
              >
                {/* Popular badge */}
                <div
                  className="absolute top-5 right-5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                  style={{ background: 'var(--brand-gold)', color: '#0a0a0a' }}
                >
                  Popular
                </div>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 flex-shrink-0"
                  style={{ background: 'rgba(74,127,165,0.15)', border: '1px solid rgba(74,127,165,0.3)' }}
                >
                  <svg width="20" height="20" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--brand-gold)' }}>
                    <rect x="8" y="8" width="28" height="34" rx="3" /><rect x="16" y="4" width="12" height="8" rx="2" />
                    <line x1="14" y1="20" x2="30" y2="20" /><line x1="14" y1="26" x2="30" y2="26" />
                    <line x1="14" y1="32" x2="24" y2="32" /><polyline points="14,17 16,19 20,15" />
                  </svg>
                </div>
                <h3 className="font-black text-white text-lg mb-2">Monthly Coaching Packages</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                  Structured monthly programmes combining lessons, fitness, and accountability, tailored to your goals.
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-white">Pricing on Application</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ── WHAT'S COVERED ── */}
      <section className="section-padding" style={{ background: 'var(--background)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-gold)' }} data-animate="fade-up">
            All Sessions Include
          </p>
          <h2 className="text-3xl font-black text-white mb-10" style={{ letterSpacing: '-0.02em' }}>
            YOU ALWAYS GET THE BEST
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                label: 'Goal-Focused',

                detail: 'Every session is built around your specific targets',
                svg: (
                  <svg width="28" height="28" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="26" cy="26" r="22" /><circle cx="26" cy="26" r="14" /><circle cx="26" cy="26" r="6" />
                    <line x1="26" y1="2" x2="26" y2="10" /><line x1="26" y1="42" x2="26" y2="50" />
                    <line x1="2" y1="26" x2="10" y2="26" /><line x1="42" y1="26" x2="50" y2="26" />
                  </svg>
                ),
              },
              {
                label: 'Progress Tracking',
                detail: 'We measure what matters so you can see real results',
                svg: (
                  <svg width="28" height="28" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="34" width="8" height="12" rx="1.5" /><rect x="20" y="24" width="8" height="22" rx="1.5" />
                    <rect x="34" y="12" width="8" height="34" rx="1.5" />
                    <line x1="46" y1="20" x2="46" y2="6" /><polyline points="40,12 46,6 52,12" />
                  </svg>
                ),
              },
              {
                label: 'Direct Access',
                detail: 'Message AJ directly for questions between sessions',
                svg: (
                  <svg width="28" height="28" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M44 32C44 33.06 43.79 34.08 43.37 35.03C42.95 35.98 42.36 36.85 41.62 37.57C40.33 38.8 38.87 39.42 37.32 39.42C36.12 39.42 34.83 39.1 33.47 38.46L26 42L28.54 34.53C27.9 33.17 27.58 31.88 27.58 30.68C27.58 29.13 28.2 27.67 29.43 26.38C30.66 25.09 32.13 24.5 33.5 24.5" />
                    <path d="M26 8H14C10.69 8 8 10.69 8 14V30C8 33.31 10.69 36 14 36H16L22 42V36H26C29.31 36 32 33.31 32 30V20" />
                    <circle cx="40" cy="14" r="8" />
                    <line x1="40" y1="10" x2="40" y2="18" /><line x1="36" y1="14" x2="44" y2="14" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <div
                key={item.label}
                className="card card-gold p-6 flex flex-col items-center text-center"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                data-animate="fade-up"
                data-animate-delay={String(i * 120)}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: 'rgba(74,127,165,0.10)',
                    border: '1px solid rgba(74,127,165,0.2)',
                    color: 'var(--brand-gold)',
                  }}
                >
                  {item.svg}
                </div>
                <h3 className="font-black text-white text-sm uppercase mb-2 tracking-tight">{item.label}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ── CTA ── */}
      <section className="relative overflow-hidden" style={{ background: '#0A1628' }}>
        <LogoWatermark size={500} opacity={0.07} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center" style={{ zIndex: 1 }}>
          <h2 className="text-3xl font-black text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
            GET IN TOUCH
          </h2>
          <p className="text-gray-300 mb-8">Get in touch to discuss the right option for you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-gold" style={{ minWidth: 180, textAlign: 'center' }}>Contact Us</Link>
            <Link href="/investor-pathway" className="btn-outline" style={{ minWidth: 180, textAlign: 'center' }}>Investor Pathway</Link>
          </div>
        </div>
      </section>
    </>
  );
}
