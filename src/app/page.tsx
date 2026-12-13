/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import { Barlow_Condensed } from 'next/font/google';
import HomeEffects from '@/components/HomeEffects';
import ReflectMotionLogo from '@/components/ReflectMotionLogo';
import { readTestimonials } from '@/lib/testimonials';
import './home.css';

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '800', '900'],
  variable: '--font-cx-display',
});

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Newly approved reviews show without a redeploy.
export const dynamic = 'force-dynamic';

const NAV = [
  { href: '#padel', label: 'Padel' },
  { href: '#pickleball', label: 'Pickleball' },
  { href: '#coaching', label: 'Coaching' },
  { href: '#web', label: 'Web design' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#partners', label: 'Partners' },
];

const FACTS = [
  ['Tennis background', 'ITF ranked'],
  ['South Africa ranking', 'Top 50 national'],
  ['Countries coached in', '5'],
  ['Sports I coach', '4'],
];

function Frame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`fr rv ${className}`}>
      <i className="c1" />
      <i className="c2" />
      {children}
    </div>
  );
}

export default async function Home() {
  const reviews = (await readTestimonials()).slice(0, 3);

  return (
    <div className={`cx ${display.variable}`}>
      <HomeEffects />

      <nav className="pill" aria-label="Main">
        <Link className="logo" href="/">
          <img src="/redesign/mark.png" alt="" width={26} height={26} />
          Activated
        </Link>
        <div className="links">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </div>
        <Link className="cta" href="/contact">Let&apos;s talk</Link>
      </nav>

      <header className="hero" id="top">
        <div className="media">
          {/* Hero video slot: swap this photo for AJ's own padel clip, e.g.
              <video autoPlay muted loop playsInline poster="/redesign/hero.jpg"><source src="/redesign/hero.mp4" type="video/mp4" /></video> */}
          <img className="court drift" src="/redesign/hero.jpg" alt="AJ on court with a mountain backdrop" />
        </div>
        <div className="shade" />
        <div className="in">
          <span className="cap rv">Padel · Pickleball · Coaching · Web design · <b>Online across South Africa</b></span>
          <h1 className="rv">Get<br />Activated</h1>
          <div className="row rv">
            <p className="intro">Hey guys. I&apos;m AJ. Coach, player, and builder. I help players get better, help clubs get padel right, and help small businesses get online. All online, all across South Africa.</p>
            <a className="btn" href="#padel">See what we do</a>
          </div>
        </div>
      </header>

      <section className="band who">
        <div className="wrap">
          <div className="rv">
            <span className="cap">Who&apos;s behind it</span>
            <h2>Coach first.<br />Builder second.</h2>
          </div>
          <div className="facts rv">
            {FACTS.map(([k, v]) => (
              <div key={k}><span className="cap">{k}</span><strong>{v}</strong></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band sec" id="padel">
        <div className="wrap">
          <div className="head rv">
            <h2>Padel</h2>
            <span className="cap">Venues · Brand · <b>We don&apos;t build</b></span>
          </div>
          <div className="grid">
            <Frame><figure className="ph2"><img src="/redesign/padel.jpg" alt="Padel rally on an outdoor court" loading="lazy" /></figure></Frame>
            <div className="copy rv">
              <p className="lead">Okay, so basically: we don&apos;t build. We originate, connect, and brand.</p>
              <p>If you&apos;ve got land, a club, or a few tired tennis courts and you&apos;re thinking padel, start with a conversation. I&apos;ll help you work out if it makes sense, what a good venue needs, and how to build a community that actually shows up.</p>
              <ul className="pts">
                <li><span>Venue basics: courts, layout, flow, the stuff that&apos;s easy to get wrong.</span></li>
                <li><span>Connecting the right people to get a project moving.</span></li>
                <li><span>Brand and launch: name, look, socials, opening events.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band sec flip" id="pickleball">
        <div className="wrap">
          <div className="head rv">
            <h2>Pickleball</h2>
            <span className="cap">Start · Improve · <b>Fight for the top court</b></span>
          </div>
          <div className="grid">
            <Frame><figure className="ph2"><img src="/redesign/pickleball.jpg" alt="Pickleball paddle and ball on a blue court" loading="lazy" /></figure></Frame>
            <div className="copy rv">
              <p className="lead">Everyone should fight for the top court.</p>
              <p>I run pickleball every week. Beginners, social players, and the competitive crew chasing a better DUPR rating. Online, I help you get started right and keep improving.</p>
              <ul className="pts">
                <li><span>Brand new? Set up your free DUPR account and learn the basics before your first game.</span></li>
                <li><span>Matchplay formats that keep it fun for mixed levels, like King of the Court.</span></li>
                <li><span>Etiquette, scoring, and the dink game. The stuff nobody explains on day one.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band sec" id="coaching">
        <div className="wrap">
          <div className="head rv">
            <h2>Coaching</h2>
            <span className="cap">Tennis · Padel · Pickleball · Beach tennis · <b>Online</b></span>
          </div>
          <div className="grid">
            <Frame><figure className="ph2"><img src="/redesign/coaching.jpg" alt="AJ serving on a grass court" loading="lazy" /></figure></Frame>
            <div className="copy rv">
              <p className="lead">Send me your video. I&apos;ll tell you exactly what to fix, and how.</p>
              <p>No fluff. I watch your game, pick the one or two things that&apos;ll make the biggest difference, and give you drills to fix them. Technique only, all online.</p>
              <div className="steps">
                <div><span className="cap"><b>Step one</b></span><strong>Film it</strong><span className="s">A few minutes of you playing, on your phone.</span></div>
                <div><span className="cap"><b>Step two</b></span><strong>I review it</strong><span className="s">Clear notes on what to fix first.</span></div>
                <div><span className="cap"><b>Step three</b></span><strong>Go train</strong><span className="s">A simple plan you can take to court.</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band sec flip" id="web">
        <div className="wrap">
          <div className="head rv">
            <h2>Web design</h2>
            <span className="cap">Small business · Clubs · Coaches · <b>Live fast</b></span>
          </div>
          <div className="grid">
            <Frame>
              <svg viewBox="0 0 400 260" role="img" aria-label="Browser window showing a simple business website">
                <rect x="20" y="20" width="360" height="220" rx="10" fill="#12233a" stroke="#2c405a" strokeWidth="2" />
                <rect x="20" y="20" width="360" height="30" rx="10" fill="#183049" />
                <circle cx="40" cy="35" r="5" fill="#2c405a" /><circle cx="56" cy="35" r="5" fill="#2c405a" /><circle cx="72" cy="35" r="5" fill="#C8A951" />
                <rect x="96" y="28" width="200" height="14" rx="7" fill="#0a1422" />
                <rect x="40" y="70" width="190" height="26" fill="#F2F7FB" /><rect x="40" y="104" width="140" height="26" fill="#F2F7FB" />
                <rect x="40" y="146" width="170" height="8" rx="4" fill="#2c405a" /><rect x="40" y="162" width="150" height="8" rx="4" fill="#2c405a" />
                <rect x="40" y="188" width="96" height="30" rx="15" fill="#C8A951" />
                <rect x="252" y="70" width="108" height="148" fill="#0D1B2A" />
                <circle cx="306" cy="130" r="22" fill="none" stroke="#C8A951" strokeWidth="3" />
              </svg>
            </Frame>
            <div className="copy rv">
              <p className="lead">A simple site that gets you found and gets you enquiries.</p>
              <p>I build fast, clean websites for South African small businesses. Trades, coaches, clinics, sports clubs. You tell me what you do, I&apos;ll get it live and looking sharp.</p>
              <ul className="pts">
                <li><span>Built mobile first, because that&apos;s where your customers are.</span></li>
                <li><span>Clear contact and enquiry flow, no clutter.</span></li>
                <li><span>The same setup I built this site on, so I know it works.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="band reviews" id="reviews">
          <div className="wrap">
            <div className="head rv">
              <h2>What players say</h2>
              <Link className="cap" href="/testimonials"><b>Read all reviews</b></Link>
            </div>
            <div className="rgrid">
              {reviews.map((t) => (
                <figure key={t.id ?? t.name} className="fr rv">
                  <i className="c1" />
                  <i className="c2" />
                  <span className="stars" aria-label={`${t.rating} out of 5`}>{'★'.repeat(t.rating)}</span>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption><strong>{t.name}</strong><span className="cap">{t.service}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band partner" id="partners">
        <div className="wrap">
          <div className="head rv"><span className="cap">Trusted network · <b>Activated partner</b></span></div>
          <div className="pgrid">
            <Frame><ReflectMotionLogo height={120} /></Frame>
            <div className="copy rv">
              <h2>Reflect Motion</h2>
              <p className="cap" style={{ margin: '14px 0 18px' }}>AI movement analysis</p>
              <p>Reflect Motion is the AI movement analysis platform built for serious athletes and coaches. It measures your movement from video, tracks reps and turns it into clear performance insights.</p>
              <p><b style={{ color: 'var(--ink)' }}>I&apos;m a co-founder of Reflect Motion.</b></p>
              <a className="btn" href="https://www.reflectmotion.com" target="_blank" rel="noopener noreferrer" style={{ marginTop: 12 }}>See it in action</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band close" id="talk">
        <div className="wrap">
          <span className="cap rv">Padel · Pickleball · Coaching · Web design</span>
          <h2 className="rv">Let&apos;s do it<span>now.</span></h2>
          <div className="row rv">
            <p style={{ margin: 0, maxWidth: '46ch', color: '#d2dde7' }}>Got a question, a project, or a video of your game? Send me a message and I&apos;ll get back to you personally.</p>
            <div className="btns">
              <Link className="btn" href="/contact">Send a message</Link>
              <a className="btn ghost" href="https://www.instagram.com/activatedbyaj_/" target="_blank" rel="noopener noreferrer">@activatedbyaj_</a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <img src="/redesign/logo.png" alt="Activated by AJ logo" width={120} style={{ height: 'auto' }} />
        <nav aria-label="Footer">
          <Link href="/about">About</Link>
          <Link href="/testimonials">Reviews</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-of-service">Terms</Link>
        </nav>
        <span>Online across South Africa</span>
      </footer>
    </div>
  );
}
