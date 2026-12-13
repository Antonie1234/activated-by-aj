import type { Metadata } from 'next';
import Link from 'next/link';
import HeroParallax from '@/components/HeroParallax';
import GoldDivider from '@/components/GoldDivider';
import ScrollAnimations from '@/components/ScrollAnimations';
import LogoWatermark from '@/components/LogoWatermark';
import ReflectMotionLogo from '@/components/ReflectMotionLogo';
import StatsCounter from '@/components/StatsCounter';
import WorldOfActivated from '@/components/WorldOfActivated';
import { readTestimonials } from '@/lib/testimonials';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Without this, Next prerenders the page at build time and bakes in
// whatever testimonials existed then — newly approved reviews wouldn't
// show up until the next deploy.
export const dynamic = 'force-dynamic';

/* ── Shared gold SVG icons (match /services page) ── */
const TennisIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="19" cy="17" rx="12" ry="14" />
    <line x1="14" y1="4" x2="14" y2="30" />
    <line x1="19" y1="3" x2="19" y2="31" />
    <line x1="24" y1="4" x2="24" y2="30" />
    <line x1="8" y1="12" x2="30" y2="12" />
    <line x1="7" y1="17" x2="31" y2="17" />
    <line x1="8" y1="22" x2="30" y2="22" />
    <line x1="19" y1="31" x2="35" y2="43" strokeWidth="3" />
  </svg>
);

const PadelIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="19" cy="17" rx="12" ry="14" />
    <circle cx="15" cy="13" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="19" cy="13" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="23" cy="13" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="15" cy="18" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="19" cy="18" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="23" cy="18" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="15" cy="23" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="19" cy="23" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="23" cy="23" r="1.5" fill="currentColor" stroke="none" />
    <line x1="19" y1="31" x2="35" y2="43" strokeWidth="3" />
  </svg>
);

const FitnessIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="17" width="5" height="10" rx="1.5" />
    <rect x="7" y="19" width="4" height="6" rx="1" />
    <line x1="11" y1="22" x2="33" y2="22" />
    <rect x="33" y="19" width="4" height="6" rx="1" />
    <rect x="37" y="17" width="5" height="10" rx="1.5" />
    <rect x="0" y="15" width="3" height="14" rx="1.5" />
    <rect x="41" y="15" width="3" height="14" rx="1.5" />
  </svg>
);

const MovementIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="28" cy="6" r="4" />
    <line x1="28" y1="10" x2="24" y2="22" />
    <line x1="26" y1="15" x2="16" y2="12" />
    <line x1="26" y1="15" x2="34" y2="20" />
    <line x1="24" y1="22" x2="14" y2="30" />
    <line x1="24" y1="22" x2="30" y2="34" />
    <line x1="14" y1="30" x2="8" y2="28" />
    <line x1="30" y1="34" x2="36" y2="38" />
    <line x1="4" y1="40" x2="40" y2="40" strokeWidth="1.5" />
  </svg>
);

const ProgramsIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="8" width="28" height="34" rx="3" />
    <rect x="16" y="4" width="12" height="8" rx="2" />
    <line x1="14" y1="20" x2="30" y2="20" />
    <line x1="14" y1="26" x2="30" y2="26" />
    <line x1="14" y1="32" x2="24" y2="32" />
    <polyline points="14,17 16,19 20,15" />
  </svg>
);

const services = [
  {
    photo: '/tennis-court.jpg',
    title: 'Tennis Coaching',
    description: 'One-on-one and group tennis sessions for all levels. Technique, strategy, footwork and mental game.',
    href: '/services#tennis',
    external: false,
  },
  {
    photo: '/aj-pickleball2.jpg',
    title: 'Padel & Pickleball',
    description: 'Advanced coaching in both Padel and Pickleball. Technical skills, tactics and competitive play for all levels.',
    href: '/services#padel',
    external: false,
  },
  {
    photo: '/fitness.jpg',
    title: 'Fitness & Conditioning',
    description: 'Personalised strength, conditioning and bodyweight programs designed around your goals and lifestyle.',
    href: '/services#fitness',
    external: false,
  },
  {
    photo: '/aj-beach.jpg',
    title: 'Movement & Beach Sports',
    description: 'Dynamic outdoor training combining functional movement, beach tennis, volleyball and agility.',
    href: '/services#movement',
    external: false,
  },
  {
    photo: '/programs.jpg',
    title: 'Programs & Plans',
    description: 'Custom workout programs, recovery plans and nutrition guidance, designed to keep you progressing.',
    href: '/services#programs',
    external: false,
  },
  {
    photo: '',
    logoUrl: 'https://reflectmotion.com/logo.png',
    title: 'AI Performance Tech',
    description: 'Powered by Reflect Motion — the AI movement analysis platform built for serious athletes and coaches. Real-time technique scoring, rep tracking, and performance insights delivered instantly. AJ is Head of Performance at Reflect Motion.',
    href: 'https://www.reflectmotion.com',
    external: true,
  },
];

export default async function Home() {
  const testimonialPreview = (await readTestimonials()).slice(0, 3);
  return (
    <>
      <ScrollAnimations />

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'var(--background)' }}
      >
        {/* Full-screen background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.jpg"
          {...{ fetchPriority: 'high' }}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0, opacity: 0.45 }}
        >
          <source src="/hero-bg-aj.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.58)', zIndex: 1 }} />

        {/* Parallax background with animated shapes */}
        <HeroParallax />

        {/* Watermark "A" icon */}
        <svg
          viewBox="18 8 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute pointer-events-none"
          style={{ width: '70vmin', height: '70vmin', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.22, zIndex: 2 }}
          aria-hidden="true"
        >
          <polygon points="18,32 26,32 30,20 34,32 42,32 30,8" fill="#4A7FA5" />
          <polygon points="24,26 36,26 34,20 26,20" fill="#0a0a0a" />
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-20">
          <div
            className="inline-flex flex-wrap justify-center items-center gap-x-1.5 sm:gap-2 gap-y-1 max-w-full px-3 sm:px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest whitespace-nowrap mb-8"
            style={{
              background: 'rgba(74,127,165,0.12)',
              border: '1px solid rgba(74,127,165,0.3)',
              color: 'var(--brand-gold)',
            }}
          >
            <span style={{ fontSize: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit' }}>Padel</span>
            <span style={{ fontSize: 'inherit', lineHeight: 'inherit' }}>·</span>
            <span style={{ fontSize: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit' }}>Racquet Sport</span>
            <span style={{ fontSize: 'inherit', lineHeight: 'inherit' }}>·</span>
            <span style={{ fontSize: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit' }}>Lifestyle</span>
            <span style={{ fontSize: 'inherit', lineHeight: 'inherit' }}>·</span>
            <span style={{ fontSize: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit' }}>Performance</span>
          </div>

          {/* Faint radial white glow behind heading */}
          <div
            aria-hidden
            className="absolute pointer-events-none"
            style={{
              width: 680,
              height: 340,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)',
              zIndex: -1,
            }}
          />

          <h1
            className="text-5xl sm:text-7xl lg:text-8xl font-black leading-none mb-6"
            style={{ letterSpacing: '-0.03em' }}
          >
            <span className="text-white block">TURN YOUR</span>
            <span className="gold-text block">ENERGY</span>
            <span className="text-white block">INTO PURPOSE</span>
          </h1>

          <p className="hero-tagline max-w-2xl mx-auto mb-5 leading-relaxed">
            Your Vibe Activates Your Tribe.
          </p>

          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gray-300 mb-8">
            Padel, Tennis &amp; Pickleball Coaching &middot; Johannesburg, South Africa
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services" className="btn-gold">
              Train With AJ
            </Link>
            <Link href="/investor-pathway" className="btn-outline">
              Build a Padel Venue
            </Link>
          </div>
        </div>
      </section>


      <GoldDivider />

      {/* ── ABOUT TEASER ── */}
      <section className="section-padding" style={{ background: '#0D1B2A' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div data-animate="slide-left">
              <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--brand-gold)' }}>
                Meet AJ
              </p>
              <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                COACHING THAT <span className="gold-text">ACTIVATES</span> YOU
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Activated is more than a coaching brand. It&apos;s a movement built around one standard of excellence. I activate your full potential across tennis, padel, pickleball, beach sports and fitness. Discipline. Energy. Purpose. Let&apos;s build something.
              </p>
              <Link href="/about" className="btn-primary">
                More About AJ
              </Link>
            </div>

            <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: '1 / 1' }} data-animate="slide-right">
              <img
                src="/aj-photo.jpg"
                alt="AJ"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ── STATS COUNTER ── */}
      <StatsCounter />

      <GoldDivider />

      {/* ── THE MODEL ── */}
      <section className="section-padding relative overflow-hidden" style={{ background: '#0D1B2A' }}>
        <LogoWatermark size={600} opacity={0.08} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center" style={{ zIndex: 1 }} data-animate="fade-up">
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--brand-gold)' }}>
            The Model
          </p>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-black mb-8 text-white"
            style={{ letterSpacing: '-0.03em', lineHeight: 1.05 }}
          >
            WE ORIGINATE.<br />WE CONNECT.<br />WE ACTIVATE.
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-3xl mx-auto">
            Activated is a sports facility concept broker and lifestyle brand. We identify premium padel opportunities,
            develop the full concept, connect the right investors, structure the deal, and brand every facility we create.
          </p>

          {/* Pillars */}
          <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
            {['Identify', 'Develop', 'Connect', 'Structure', 'Activate'].map((pillar, i, arr) => (
              <span key={pillar} className="flex items-center gap-3">
                <span className="text-sm font-black uppercase tracking-widest" style={{ color: 'var(--brand-gold)' }}>
                  {pillar}
                </span>
                {i < arr.length - 1 && (
                  <span className="text-sm font-bold" style={{ color: 'rgba(255,255,255,0.5)' }}> · </span>
                )}
              </span>
            ))}
          </div>

          <Link href="/investor-pathway" className="btn-gold-outline">
            Explore the Investor Pathway
          </Link>
        </div>
      </section>

      <GoldDivider />

      {/* ── SERVICES ── */}
      <section className="section-padding relative overflow-hidden" style={{ background: 'var(--surface)' }}>
        {/* A power button watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 0 }}>
          <svg width="800" height="800" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.07 }}>
            <polygon points="30,2 6,58 14,58 20,42 40,42 46,58 54,58" fill="white" />
            <polygon points="18,36 42,36 40,28 20,28" fill="black" />
            <path d="M 36.2,12.8 A 9,9 0 1 1 23.8,12.8" stroke="black" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <line x1="30" y1="10.5" x2="30" y2="18" stroke="black" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6" style={{ zIndex: 1 }}>
          <div className="text-center mb-10" data-animate="fade-up">
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--brand-gold)' }}>
              What I Offer
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-white" style={{ letterSpacing: '-0.02em' }}>
              SERVICES
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const cardInner = (
                <div
                  className="card card-gold h-full flex flex-col overflow-hidden"
                  style={{ background: 'var(--surface-2)' }}
                >
                  {'logoUrl' in service && service.logoUrl ? (
                    <div
                      className="w-full h-48 flex items-center justify-center"
                      style={{
                        background: '#0D1B2A',
                        borderBottom: '1px solid rgba(232,244,253,0.15)',
                      }}
                    >
                      <ReflectMotionLogo
                        height={60}
                        maxWidth="55%"
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <img
                      src={service.photo}
                      alt={service.title}
                      className="w-full h-48"
                      style={{ objectFit: 'cover', objectPosition: 'center center' }}
                      loading="lazy"
                    />
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <h3
                      className="text-base font-black uppercase mb-2 tracking-tight transition-colors"
                      style={{ letterSpacing: '-0.01em', color: 'white' }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed flex-1">{service.description}</p>
                  </div>
                </div>
              );
              return service.external ? (
                <a
                  key={service.title}
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                  data-animate="fade-up"
                  data-animate-delay={String(i * 100)}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >{cardInner}</a>
              ) : (
                <Link
                  key={service.title}
                  href={service.href}
                  className="block group"
                  data-animate="fade-up"
                  data-animate-delay={String(i * 100)}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >{cardInner}</Link>
              );
            })}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ── WORLD OF ACTIVATED ── */}
      <WorldOfActivated />

      <GoldDivider />

      {/* ── TESTIMONIALS PREVIEW ── */}
      <section className="section-padding relative overflow-hidden" style={{ background: 'var(--background)' }}>
        <LogoWatermark size={700} opacity={0.05} />
        {/* Faint radial white glow behind section heading */}
        <div
          aria-hidden
          className="absolute pointer-events-none"
          style={{
            width: 560,
            height: 200,
            top: '4rem',
            left: '50%',
            transform: 'translateX(-50%)',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6" style={{ zIndex: 1 }}>
          <div className="text-center mb-10" data-animate="fade-up">
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--brand-gold)' }}>
              Real Results
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-white" style={{ letterSpacing: '-0.02em' }}>
              WHAT CLIENTS SAY
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonialPreview.map((t, i) => (
              <Link
                key={t.id ?? t.name}
                href="/testimonials"
                className="block group"
                data-animate="fade-up"
                data-animate-delay={String(i * 150)}
              >
                <div
                  className="card p-8 flex flex-col h-full transition-all duration-200"
                  style={{ background: 'var(--surface)' }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      style={{
                        width: 64, height: 64, borderRadius: '50%',
                        background: '#0D1B2A',
                        border: '2px solid var(--brand-gold)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <span style={{ color: 'var(--brand-gold)', fontSize: '1.2rem', fontWeight: 'bold' }}>{t.initials}</span>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{t.name}</p>
                      <div
                        className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider"
                        style={{
                          background: 'rgba(74,127,165,0.15)',
                          color: 'var(--brand-gold)',
                          border: '1px solid rgba(74,127,165,0.35)',
                        }}
                      >
                        {t.service}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <span key={j} style={{ color: '#C8A951' }}>★</span>
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1">{t.quote}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ── ACTIVATED PARTNERS ── */}
      <section
        className="relative overflow-hidden"
        style={{ background: '#0D1B2A', paddingTop: '60px', paddingBottom: '60px' }}
      >
        {/* Dot-grid tech pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(232,244,253,0.045) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Steel-blue section background glow — absolutely positioned, no layout impact */}
        <div
          aria-hidden
          className="pointer-events-none"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 800,
              height: 800,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(74,127,165,0.045) 0%, transparent 65%)',
              flexShrink: 0,
            }}
          />
        </div>

        {/* Pulsing white glow — position entirely inline so it never enters normal flow */}
        <div
          aria-hidden
          className="animate-partners-glow"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 560,
            height: 560,
            borderRadius: '50%',
            pointerEvents: 'none',
            background: 'radial-gradient(circle, rgba(232,244,253,0.09) 0%, transparent 65%)',
          }}
        />

        {/* Static light rays — all absolute, zero layout impact */}
        <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(135deg, rgba(232,244,253,0.03) 0%, transparent 55%)' }} />
        <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(250deg, rgba(232,244,253,0.025) 0%, transparent 50%)' }} />
        <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(30deg, rgba(232,244,253,0.02) 0%, transparent 45%)' }} />

        {/* A mark watermark — large & prominent, absolute so it never affects height */}
        <LogoWatermark size={580} opacity={0.08} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6" style={{ zIndex: 1 }}>
          <div className="text-center mb-6" data-animate="fade-up">
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--brand-gold)' }}>
              Trusted Network
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-white" style={{ letterSpacing: '-0.02em' }}>
              ACTIVATED PARTNERS
            </h2>
            <p className="mt-3 text-gray-400 max-w-xl mx-auto">
              People I trust and work alongside, extending the Activated network beyond sport.
            </p>
          </div>

          <div className="max-w-md mx-auto">

            {/* ── Reflect Motion card ── */}
            <div
              className="relative rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_12px_64px_rgba(0,0,0,0.7),0_0_32px_rgba(232,244,253,0.08)]"
              style={{
                background: '#070F18',
                border: '1px solid rgba(232,244,253,0.15)',
              }}
              data-animate="fade-up"
            >
              {/* Radial glow centred behind logo area */}
              <div
                className="absolute top-0 left-1/2 pointer-events-none"
                style={{
                  width: 360,
                  height: 260,
                  transform: 'translateX(-50%)',
                  background: 'radial-gradient(circle, rgba(232,244,253,0.05) 0%, transparent 70%)',
                }}
              />

              <div className="relative flex flex-col items-center text-center px-8 py-8" style={{ zIndex: 1 }}>
                {/* Activated Partner badge */}
                <div className="mb-5">
                  <span
                    className="text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
                    style={{
                      color: 'var(--brand-gold)',
                      border: '1px solid rgba(74,127,165,0.3)',
                      background: 'rgba(74,127,165,0.08)',
                    }}
                  >
                    Activated Partner
                  </span>
                </div>

                {/* Logo — larger, centred */}
                <div className="mb-4">
                  <ReflectMotionLogo height={56} />
                </div>

                {/* Subtitle */}
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: 'var(--brand-gold)', letterSpacing: '0.12em' }}
                >
                  AI-Powered Movement Analysis
                </p>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Reflect Motion is the AI movement analysis platform built for serious athletes and coaches. Real-time technique scoring, rep tracking, and performance insights delivered instantly. AJ is Head of Performance at Reflect Motion.
                </p>

                {/* Full-width CTA button */}
                <a
                  href="https://www.reflectmotion.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  style={{ display: 'block', width: '100%', textAlign: 'center' }}
                >
                  SEE IT IN ACTION
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

    </>
  );
}
