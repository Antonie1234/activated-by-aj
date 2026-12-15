/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import HomeEffects from '@/components/HomeEffects';
import HomeGallery from '@/components/HomeGallery';
import ReflectMotionLogo from '@/components/ReflectMotionLogo';
import { readTestimonials } from '@/lib/testimonials';
import { firstName } from '@/lib/firstName';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Reflect Motion stays off all public pages until AJ's partner confirms (AJ, 14 Dec 2026).
// Flip to true only when AJ says so.
const SHOW_REFLECT_MOTION = false;

// Pre-rendered for speed; refreshed every 5 minutes so newly approved reviews still show.
export const revalidate = 300;



const FACTS = [
  ['Tennis background', 'ITF ranked'],
  ['South Africa', 'Top 50'],
  ['Countries coached', '5'],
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
  const reviews = (await readTestimonials()).filter((t) => t.quote.length < 420).slice(0, 6);

  return (
    <div className="cx">
      <HomeEffects />


      <header className="hero" id="top">
        <div className="media">
          {/* Hero video slot: swap this photo for AJ's own padel clip, e.g.
              <video autoPlay muted loop playsInline poster="/redesign/hero.jpg"><source src="/redesign/hero.mp4" type="video/mp4" /></video> */}
          <picture><source media="(max-width: 640px)" srcSet="/redesign/hero-m-poster.webp" /><img className="court hp" src="/redesign/hero-poster.webp" alt="" fetchPriority="high" decoding="async" /></picture>
          <video className="court hv" autoPlay muted loop playsInline preload="auto"><source media="(max-width: 640px)" src="/redesign/hero-m-v4.mp4" type="video/mp4" /><source src="/redesign/hero-v4.mp4" type="video/mp4" /></video>
        </div>
        <div className="shade" />
        <div className="streaks" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <div className="hud" aria-hidden="true">
          <span className="hud-tl">AJ / Activated<br />Coach · Player · Builder</span>
          <span className="hud-tr"><b>Status · Online worldwide</b></span>
          <i className="x x1">+</i><i className="x x2">+</i>
        </div>
        <div className="in">
          <span className="cap rv">Tennis · Padel · Pickleball · Web design · <b>Online worldwide</b></span>
          <h1 className="rv">Get<br />Activated</h1>
          <div className="row rv">
            <p className="intro">Hey guys, I&apos;m AJ. Former ITF-ranked player, Junior Davis Cup for South Africa, and over ten years coaching tennis, padel, pickleball and beach tennis in five countries. Now it&apos;s all online.<span className="tag">Your vibe activates your tribe.</span></p>
            <a className="btn" href="#padel">See what we do</a>
          </div>
        </div>
      </header>

      <div className="ticker" aria-hidden="true"><div className="ticker-in">{Array.from({ length: 2 }).map((_, k) => (<span key={k}>Tennis <i>✦</i> Padel <i>✦</i> Pickleball <i>✦</i> Beach tennis <i>✦</i> Web design <i>✦</i> Online worldwide <i>✦</i> Your vibe activates your tribe <i>✦</i> </span>))}</div></div>

      <section className="b3d">
        <div className="b3d-in">
          <div className="b3d-t rv">
            <span className="cap">Meet AJ · Coach · Player · <b>Builder</b></span>
            <h3>Your vibe<br /><span>activates your tribe.</span></h3>
            <p className="b3d-p">Okay, so basically: I grew up on the South African junior circuit. National top 50, Junior Davis Cup, then chasing ITF points to a world ranking inside the top 800. Then I switched sides of the net. Over a decade coaching tennis, padel, pickleball and beach tennis in South Africa, Thailand, the US and beyond. Here&apos;s what all those hours taught me: energy is contagious. Bring the right vibe and the whole group lifts. That&apos;s Activated, on court and online.</p>
            <ul className="b3d-l">
              <li><b>01</b> Read the game</li>
              <li><b>02</b> Keep it simple</li>
              <li><b>03</b> Leave people better</li>
            </ul>
            <a className="b3d-a" href="/about">Meet AJ</a>
          </div>
          <div className="b3d-r">
          <div className="vibe rv" aria-hidden="true">
            <figure className="vb vb1" data-tilt><video muted loop playsInline preload="none" data-poster="/redesign/vibe-pickle-poster.webp"><source src="/redesign/vibe-pickle.mp4" type="video/mp4" /></video><figcaption className="cap">Pickleball</figcaption></figure>
            <figure className="vb vb2" data-tilt><video muted loop playsInline preload="none" data-poster="/redesign/vibe-tennis2-poster.webp"><source src="/redesign/vibe-tennis2.mp4" type="video/mp4" /></video><figcaption className="cap">Tennis</figcaption></figure>
            <figure className="vb vb3" data-tilt><video muted loop playsInline preload="none" data-poster="/redesign/vibe-beach-poster.webp"><source src="/redesign/vibe-beach.mp4" type="video/mp4" /></video><figcaption className="cap">Beach tennis</figcaption></figure>
          </div>
          <div className="tilt rv">
            {FACTS.map(([k, v]) => (
              <div key={k} className="tc"><span className="cap">{k}</span><strong>{v}</strong></div>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section className="reelv" aria-label="AJ on court">
        <div className="reelv-bg" aria-hidden="true" />
        <div className="reelv-in">
          <div className="reelv-t rv">
            <span className="cap">On court · Under lights · <b>Pickleball</b></span>
            <h3>Watch me<br /><span>work.</span></h3>
            <p>Sunset sessions, real rallies, the whole crew out on court. This is what a week of pickleball looks like.</p>
            <a className="b3d-a" href="https://www.instagram.com/activatedbyaj_/">More on Instagram @activatedbyaj_</a>
          </div>
          <div className="fan rv" aria-hidden="true">
            <img className="f1" src="/redesign/fan-tennis.webp" alt="" loading="lazy" data-tilt />
            <img className="f2" src="/redesign/fan-pickle.webp" alt="" loading="lazy" data-tilt />
            <img className="f3" src="/redesign/fan-beach.webp" alt="" loading="lazy" data-tilt />
          </div>
          <div className="phone3d rv">
            <video muted loop playsInline preload="none" data-poster="/redesign/aj-reel-poster.webp"><source src="/redesign/aj-reel.mp4" type="video/mp4" /></video>
          </div>
        </div>
      </section>

      <section className="band sec" id="padel">
        <div className="wrap">
          <div className="head rv">
            <h2>Padel</h2>
            <span className="cap">Players · Clubs · Venues · <b>Worldwide</b></span>
          </div>
          <div className="grid">
            <Frame><figure className="ph2"><img src="/redesign/padel.webp" alt="Padel rally on an outdoor court" loading="lazy" /></figure></Frame>
            <div className="copy rv">
              <p className="lead">Okay, so basically: padel is the sport everyone wants to try. We help it land properly.</p>
              <p>Wherever you are in the world, we work with you online. Players who want to get better fast. Clubs with a few tired tennis courts. Owners with land and a big idea. We don&apos;t build. We originate, connect, and brand.</p>
              <ul className="pts">
                <li><span><b>Players.</b> Online padel coaching: video review of your game, shot selection, court positioning and match tactics.</span></li>
                <li><span><b>Clubs and venues.</b> Venue basics: courts, layout, flow, and the stuff that&apos;s easy to get wrong.</span></li>
                <li><span><b>Owners and investors.</b> Connecting the right people, then brand and launch: name, look, socials, opening events.</span></li>
              </ul>
              <a className="more" href="/investor-pathway">Thinking of investing in padel? See the investor pathway</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band sec bgm" id="pickleball">
        <div className="bgmedia" aria-hidden="true">
          {/* Pickleball video slot: swap for AJ's clip, e.g.
              <video autoPlay muted loop playsInline poster="/redesign/pickleball.jpg"><source src="/redesign/pickleball.mp4" type="video/mp4" /></video> */}
          <img src="/redesign/pickleball-bg.webp" alt="" loading="lazy" decoding="async" />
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
            <img src="/redesign/coaching.webp" alt="AJ serving on a grass court" loading="lazy" />
            <div className="tvid"><video muted loop playsInline preload="none" data-poster="/redesign/tennis-motion-poster.webp" aria-label="AJ serving with Reflect Motion movement tracking overlaid"><source src="/redesign/tennis-motion.mp4" type="video/mp4" /></video><span className="cap">Tennis Motion · Serve</span></div>
            <div className="tban-in">
              <span className="cap">Former ITF player · Video review · <b>Online</b></span>
              <h2>Tennis<br />coaching</h2>
            </div>
          </div>
          <div className="tgrid">
            <div className="copy rv">
              <p className="lead">Send me your tennis video. I&apos;ll tell you exactly what to fix, and how.</p>
              <p>No fluff. I watch your game, pick the one or two things that&apos;ll make the biggest difference, and give you drills to fix them. Technique only, all online.</p>
              <p className="rm-note">Movement tracking in the clip by Reflect Motion: measurements alongside a coach&apos;s eye. I&apos;m a co-founder of Reflect Motion.</p>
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
            <div className="mock rv" role="img" aria-label="Laptop and phone playing a scroll-through of the Activated site">
        <img className="wm" src="/redesign/mark-lg.webp" alt="" loading="lazy" />
        <div className="laptop">
          <div className="scr vid"><video muted loop playsInline preload="none" data-poster="/redesign/site-poster.webp"><source src="/redesign/site.mp4" type="video/mp4" /></video></div>
          <div className="base" />
        </div>
        <div className="phone">
          <div className="scr vid"><video muted loop playsInline preload="none" data-poster="/redesign/site-m-poster.webp"><source src="/redesign/site-m.mp4" type="video/mp4" /></video></div>
        </div>
        <span className="chip chip1"><b>01</b> Mobile first</span>
        <span className="chip chip2"><b>02</b> Fast to load</span>
        <span className="chip chip3"><b>03</b> Enquiries in</span>
        <span className="mock-cap cap">Live build · <b>this site</b></span>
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

      <HomeGallery />

      {reviews.length > 0 && (
        <section className="band reviews" id="reviews">
          <div className="wrap">
            <div className="head rv">
              <div>
                <span className="cap">Testimonials · <b>5 stars</b></span>
                <h2 style={{ marginTop: 12 }}>What players say</h2>
              </div>
              <div className="rv-btns">
                <Link className="btn" href="/reviews">Leave a review</Link>
                <Link className="btn ghost" href="/testimonials">Read all reviews</Link>
              </div>
            </div>
            <div className="rgrid">
              {reviews.map((t) => (
                <figure key={t.id ?? t.name} className="fr rv">
                  <i className="c1" />
                  <i className="c2" />
                  <span className="stars" aria-label={`${t.rating} out of 5`}>{'★'.repeat(t.rating)}</span>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption><strong>{firstName(t.name)}</strong><span className="cap">{t.service}</span></figcaption>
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
        <div className="cbg" aria-hidden="true">
          <video muted loop playsInline preload="none" data-poster="/redesign/reel-poster.webp"><source src="/redesign/reel.mp4" type="video/mp4" /></video>
        </div>
        <img className="wm wm-close" src="/redesign/mark-lg.webp" alt="" aria-hidden="true" loading="lazy" />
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
