/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import HomeEffects from '@/components/HomeEffects';
import ReflectMotionLogo from '@/components/ReflectMotionLogo';
import { readTestimonials } from '@/lib/testimonials';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Reflect Motion stays off all public pages until AJ's partner confirms (AJ, 14 Dec 2026).
// Flip to true only when AJ says so.
const SHOW_REFLECT_MOTION = false;

// Newly approved reviews show without a redeploy.
export const dynamic = 'force-dynamic';


const REEL = [
  { src: '/redesign/g1.jpg', alt: 'AJ hitting a backhand dink' },
  { src: '/redesign/g2.jpg', alt: 'AJ stretching for a forehand volley' },
  { src: '/redesign/g3.jpg', alt: 'AJ ready at the kitchen line' },
  { src: '/redesign/g5.jpg', alt: 'AJ hitting a forehand at the net' },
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
    <div className="cx">
      <HomeEffects />


      <header className="hero" id="top">
        <div className="media">
          {/* Hero video slot: swap this photo for AJ's own padel clip, e.g.
              <video autoPlay muted loop playsInline poster="/redesign/hero.jpg"><source src="/redesign/hero.mp4" type="video/mp4" /></video> */}
          <img className="court drift" src="/redesign/hero.jpg" alt="AJ on court with a mountain backdrop" />
        </div>
        <div className="shade" />
        <div className="in">
          <span className="cap rv">Tennis · Padel · Pickleball · Web design · <b>Online worldwide</b></span>
          <h1 className="rv">Get<br />Activated</h1>
          <div className="row rv">
            <p className="intro">Hey guys. I&apos;m AJ. Coach, player, and builder. I help players get better, help clubs get padel right, and help small businesses get online. All online, all across the world.</p>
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

      <section className="band sec bgm" id="pickleball">
        <div className="bgmedia" aria-hidden="true">
          {/* Pickleball video slot: swap for AJ's clip, e.g.
              <video autoPlay muted loop playsInline poster="/redesign/pickleball.jpg"><source src="/redesign/pickleball.mp4" type="video/mp4" /></video> */}
          <video autoPlay muted loop playsInline poster="/redesign/pickleball-poster.jpg"><source src="/redesign/pickleball.mp4" type="video/mp4" /></video>
        </div>
        <div className="wrap">
          <div className="head rv">
            <h2>Pickleball</h2>
            <span className="cap">Start · Improve · <b>Fight for the top court</b></span>
          </div>
          <div className="glass rv">
            <p className="lead">Everyone should fight for the top court.</p>
            <p>I run pickleball every week. Beginners, social players, and the competitive crew chasing a better DUPR rating. Online, I help you get started right and keep improving.</p>
            <ul className="pts">
              <li><span>Brand new? Set up your free DUPR account and learn the basics before your first game.</span></li>
              <li><span>Matchplay formats that keep it fun for mixed levels, like King of the Court.</span></li>
              <li><span>Etiquette, scoring, and the dink game. The stuff nobody explains on day one.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band sec tennis" id="tennis">
        <div className="wrap">
          <div className="tban rv">
            <img src="/redesign/coaching.jpg" alt="AJ serving on a grass court" loading="lazy" />
            <div className="tban-in">
              <span className="cap">Former ITF player · Video review · <b>Online</b></span>
              <h2>Tennis<br />coaching</h2>
            </div>
          </div>
          <div className="tgrid">
            <div className="copy rv">
              <p className="lead">Send me your tennis video. I&apos;ll tell you exactly what to fix, and how.</p>
              <p>No fluff. I watch your game, pick the one or two things that&apos;ll make the biggest difference, and give you drills to fix them. Technique only, all online.</p>
            </div>
            <ol className="tsteps rv">
              <li><strong>Film it</strong><span>A few minutes of you playing, on your phone.</span></li>
              <li><strong>I review it</strong><span>Clear notes on what to fix first.</span></li>
              <li><strong>Go train</strong><span>A simple plan you can take to court.</span></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="band sec flip web" id="web">
        <div className="wrap">
          <div className="head rv">
            <h2>Web design</h2>
            <span className="cap">Small business · Clubs · Coaches · <b>Live fast</b></span>
          </div>
          <div className="grid">
            <div className="mock rv" role="img" aria-label="Laptop and phone showing an Activated-style website">
              <img className="wm" src="/redesign/mark-lg.png" alt="" />
              <div className="laptop">
                <div className="scr">
                  <div className="m-nav"><i /><span /><span /><span /><b /></div>
                  <div className="m-hero"><div className="m-h">Your<br />business<br />online</div><div className="m-btn" /></div>
                  <div className="m-cards"><div /><div /><div /></div>
                </div>
                <div className="base" />
              </div>
              <div className="phone">
                <div className="scr">
                  <div className="m-nav sm"><i /><b /></div>
                  <div className="m-h sm">Book<br />today</div>
                  <div className="m-btn" />
                  <div className="m-line" /><div className="m-line s" />
                </div>
              </div>
            </div>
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

      <section className="band reel" id="reel">
        <div className="wrap">
          <div className="head rv">
            <h2>On court</h2>
            <span className="cap">From the archive · <b>More coming</b></span>
          </div>
        </div>
        <div className="strip rv" id="strip" tabIndex={0}>
          {REEL.map((r) => (
            <figure key={r.src} className="fr">
              <i className="c1" />
              <i className="c2" />
              <img src={r.src} alt={r.alt} loading="lazy" />
            </figure>
          ))}
        </div>
        <div className="wrap sbtns">
          <button type="button" id="sprev" aria-label="Previous photo">←</button>
          <button type="button" id="snext" aria-label="Next photo">→</button>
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

      {SHOW_REFLECT_MOTION && (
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
      )}

      <section className="band close" id="talk">
        <img className="wm wm-close" src="/redesign/mark-lg.png" alt="" aria-hidden="true" />
        <div className="wrap">
          <span className="cap rv">Tennis · Padel · Pickleball · Web design</span>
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

    </div>
  );
}
