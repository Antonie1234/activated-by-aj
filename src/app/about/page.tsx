import type { Metadata } from 'next';
import Link from 'next/link';
import GoldDivider from '@/components/GoldDivider';
import ScrollAnimations from '@/components/ScrollAnimations';
import LogoWatermark from '@/components/LogoWatermark';

export const metadata: Metadata = {
  title: 'About AJ – Former ITF Player & Coach',
  description:
    'Former ITF top-800 player and Junior Davis Cup representative, coaching across South Africa, Thailand and the US, now coaching online worldwide.',
  alternates: { canonical: '/about' },
  openGraph: {
    images: [{ url: '/og-activated.png', width: 1200, height: 630, alt: 'Activated: tennis, padel, pickleball and web design, online worldwide' }],
    title: 'About AJ – Former ITF Player & Coach',
    description: 'Former ITF top-800 player and Junior Davis Cup representative, coaching across South Africa, Thailand and the US, now coaching online worldwide.',
    url: '/about',
  },
};

const values = [
  { label: 'Energy',   description: 'Every session is charged with intent and drive.' },
  { label: 'Respect',  description: 'For the game, for the process, for every client.' },
  { label: 'Purpose',  description: 'Training is always connected to your bigger goals.' },
];

export default function About() {
  return (
    <>
      <ScrollAnimations />

      {/* ── HERO ── */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: '#0D1B2A' }}
      >
        {/* Radial glow — centred behind logo */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 640, height: 640,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,244,253,0.07) 0%, transparent 68%)',
          }}
        />
        {/* Pulse ring */}
        <div
          className="hero-pulse-ring"
          style={{ top: '50%', left: '50%', width: 520, height: 520 }}
        />
        {/* Logo watermark */}
        <LogoWatermark size={460} opacity={0.06} />
        {/* Text content */}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center" style={{ zIndex: 1 }} data-animate="fade-up">
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-gold)' }}>
            Who I Am
          </p>
          <h1 className="text-5xl sm:text-7xl font-black text-white mb-6" style={{ letterSpacing: '-0.03em' }}>
            MEET <span className="gold-text">AJ</span>
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Coach. Athlete. Activator. On a mission to turn your energy into purpose.
          </p>
        </div>
      </section>

      <GoldDivider />

      {/* ── MAIN BIO ── */}
      <section className="section-padding" style={{ background: 'var(--surface)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">

            {/* Photo */}
            <div className="md:sticky md:top-28" data-animate="slide-left">
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(232,244,253,0.2)' }}
              >
                <img
                  src="/aj-pickleball.jpg"
                  alt="AJ"
                  className="w-full object-cover"
                  style={{ maxHeight: '520px', objectPosition: 'top' }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Bio content */}
            <div data-animate="slide-right">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-gold)' }}>
                The Story
              </p>
              <h2 className="text-3xl font-black text-white mb-8" style={{ letterSpacing: '-0.02em' }}>
                MORE THAN A COACH
              </h2>
              <div className="space-y-5 text-gray-400 leading-relaxed">
                <p>
                  Former ITF Top 800-ranked player and internationally qualified coach across tennis, padel, pickleball, beach tennis and fitness. Over a decade of elite coaching experience across South Africa, Thailand, the United States and beyond.
                </p>
                <p>
                  Before coaching was a career, it was a way of life. Growing up competing on the national circuit in South Africa, representing at Junior Davis Cup level, and training in professional squads — the standard was always high. That competitive foundation is what every client gets access to.
                </p>
                <p>
                  Off the court, AJ is building something bigger. Activated is a premium racquet sport brand and facility development platform. The vision is a fully integrated sports ecosystem — and it&apos;s already in motion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <GoldDivider />

      {/* ── COACHING PHILOSOPHY ── */}
      <section className="section-padding" style={{ background: 'var(--surface)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14" data-animate="fade-up">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-gold)' }}>
              How I Coach
            </p>
            <h2 className="text-4xl font-black text-white" style={{ letterSpacing: '-0.02em' }}>
              MY COACHING PHILOSOPHY
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: 'Movement First',
                body: 'Every great result starts with how you move. Before technique, before tactics — vision training and movement patterns are the foundation. Get the movement right and everything else follows.',
                svg: (
                  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="26" cy="26" r="22" /><circle cx="26" cy="26" r="14" /><circle cx="26" cy="26" r="6" />
                    <line x1="26" y1="2" x2="26" y2="10" /><line x1="26" y1="42" x2="26" y2="50" />
                    <line x1="2" y1="26" x2="10" y2="26" /><line x1="42" y1="26" x2="50" y2="26" />
                  </svg>
                ),
              },
              {
                title: 'Vision Over Reaction',
                body: "The best players don't react — they read. Training the eyes and anticipation before the body moves is what separates good from elite. Vision is the skill most coaches skip.",
                svg: (
                  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M26 44 C26 44 10 38 10 24 C10 16 16 10 22 10 C23.5 10 25 10.5 26 11.5 C27 10.5 28.5 10 30 10 C36 10 42 16 42 24 C42 38 26 44 26 44Z" />
                    <path d="M26 12 C26 12 20 18 20 24 C20 28 22 31 26 33" />
                    <path d="M26 12 C26 12 32 18 32 24 C32 28 30 31 26 33" />
                    <line x1="22" y1="7" x2="22" y2="4" /><line x1="26" y1="6" x2="26" y2="3" /><line x1="30" y1="7" x2="30" y2="4" />
                  </svg>
                ),
              },
              {
                title: 'Progress Over Perfection',
                body: "Perfection stalls. Progress builds. Every session is about moving forward — one rep, one pattern, one mindset shift at a time. The compound effect of consistent improvement is unstoppable.",
                svg: (
                  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="34" width="8" height="12" rx="1.5" /><rect x="20" y="24" width="8" height="22" rx="1.5" /><rect x="34" y="12" width="8" height="34" rx="1.5" />
                    <line x1="46" y1="20" x2="46" y2="6" /><polyline points="40,12 46,6 52,12" />
                  </svg>
                ),
              },
            ].map((pillar, i) => (
              <div
                key={pillar.title}
                className="card card-gold flex flex-col items-center text-center p-8"
                data-animate="fade-up"
                data-animate-delay={String(i * 120)}
                style={{ background: 'var(--background)', border: '1px solid var(--border)' }}
              >
                <div className="mb-6" style={{ color: 'var(--brand-gold)' }}>{pillar.svg}</div>
                <h3 className="text-lg font-black text-white mb-3 uppercase tracking-tight">{pillar.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ── VALUES + VIDEO ── */}
      <section className="relative overflow-hidden section-padding" style={{ background: '#000' }}>
        <LogoWatermark size={700} opacity={0.1} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6" style={{ zIndex: 1 }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* LEFT — Values */}
            <div data-animate="slide-left">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--brand-gold)' }}>
                What Drives Me
              </p>
              <h2 className="text-4xl font-black text-white mb-10" style={{ letterSpacing: '-0.02em' }}>
                MY VALUES
              </h2>
              <div className="flex flex-col gap-7">
                {values.map((v) => (
                  <div key={v.label} className="flex gap-5 items-start">
                    <div
                      className="w-1 rounded-full flex-shrink-0 mt-1"
                      style={{ height: '2.5rem', background: 'linear-gradient(180deg, var(--brand-gold), transparent)' }}
                    />
                    <div>
                      <h3 className="text-lg font-black mb-1" style={{ color: 'var(--brand-gold)' }}>{v.label}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{v.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/contact" className="btn-gold">
                  Get In Touch
                </Link>
              </div>
            </div>

            {/* RIGHT — Video */}
            <div data-animate="slide-right">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                style={{
                  width: '100%',
                  maxHeight: '520px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  display: 'block',
                  border: '1px solid rgba(232,244,253,0.2)',
                }}
              >
                <source src="/tennismontage.mp4" type="video/mp4" />
                <source src="/tennis-montage.mp4" type="video/mp4" />
              </video>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
