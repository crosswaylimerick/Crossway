import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Instagram,
  Heart,
  UsersRound,
  Menu,
  Play,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Christ",
    text: "Jesus is at the centre of our faith, our hope and the way we live.",
    tone: "coral",
  },
  {
    number: "02",
    title: "Compassion",
    text: "We make space for people, care for one another and put love into action.",
    tone: "yellow",
  },
  {
    number: "03",
    title: "Community",
    text: "Different generations, stories and backgrounds — growing in faith together.",
    tone: "blue",
  },
];

const instagramUrl = "https://www.instagram.com/crossway.castletroy/";
const linktreeUrl = "https://linktr.ee/crosswaycastletroy";
const weeklyUpdatesUrl =
  "https://mailchi.mp/56c0ffb65572/crossway-weekly-announcements";

export default function HomePage() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="site-container header-inner">
          <Link href="/" className="brand" aria-label="Crossway Castletroy home">
            <Image
              src="/images/crossway-wordmark.jpg"
              alt="Crossway — Christ, Compassion, Community"
              width={1536}
              height={512}
              priority
              className="wordmark"
            />
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            <a href="#welcome">Welcome</a>
            <a href="#our-heart">Our heart</a>
            <a href="#sundays">Sundays</a>
            <a href="#connect">Connect</a>
            <Link href="/members" className="members-link">Members <ArrowRight size={14} /></Link>
          </nav>

          <details className="mobile-nav">
            <summary aria-label="Open navigation"><Menu size={23} /></summary>
            <nav aria-label="Mobile navigation links">
              <a href="#welcome">Welcome</a>
              <a href="#our-heart">Our heart</a>
              <a href="#sundays">Sundays</a>
              <a href="#connect">Connect</a>
              <Link href="/members">Members</Link>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="site-container hero-grid">
          <div className="hero-content">
            <div className="eyebrow hero-eyebrow"><span /> CASTLETROY · LIMERICK</div>
            <h1>Faith for real life.<br /><em>Room for everyone.</em></h1>
            <p className="hero-lead">
              A church where generations meet, friendships grow and we follow Jesus together.
            </p>
            <div className="hero-buttons">
              <a className="button button-bright" href="#sundays">Plan your Sunday <ArrowRight size={17} /></a>
              <a className="button button-ghost" href="#welcome"><Play size={15} /> Get to know us</a>
            </div>
            <div className="hero-meta">
              <span className="meta-dot" />
              CHRIST <b>+</b> COMPASSION <b>+</b> COMMUNITY
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-label"><span className="label-mark">C</span><span>ONE CHURCH.<br />MANY GENERATIONS.</span></div>
            <Image
              src="/images/crossway-community.jpg"
              alt="The Crossway community, represented by people of different generations"
              width={1536}
              height={878}
              priority
              className="community-art"
            />
            <div className="visual-caption">YOU BELONG HERE <span>↗</span></div>
          </div>
          <div className="hero-bottom-note">A COMMUNITY IN THE HEART OF CASTLETROY</div>
        </div>
      </section>

      <section id="welcome" className="welcome-section section-pad">
        <div className="site-container welcome-grid">
          <div className="welcome-heading">
            <p className="eyebrow eyebrow-dark">NEW HERE?</p>
            <h2>Come as you are.<br /><span>Find your people.</span></h2>
          </div>
          <div className="welcome-copy">
            <p>
              Whether church is familiar, completely new, or somewhere in between,
              there is a place for you at Crossway. We are a growing church family
              in Castletroy, learning to follow Jesus and care for our neighbours.
            </p>
            <a className="inline-link" href={linktreeUrl} target="_blank" rel="noreferrer">
              Find out more about Crossway <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section id="our-heart" className="heart-section section-pad">
        <div className="site-container">
          <div className="section-topline">
            <p className="eyebrow eyebrow-dark">WHAT WE ARE ABOUT</p>
            <p className="section-aside">The heart of Crossway</p>
          </div>
          <div className="heart-heading-row">
            <h2>Three things.<br /><span>One shared heartbeat.</span></h2>
            <p>Our name says a lot about who we are and the kind of community we want to be.</p>
          </div>
          <div className="value-grid">
            {values.map((item) => (
              <article className={`value-card tone-${item.tone}`} key={item.title}>
                <div className="value-top"><span>{item.number}</span><Heart size={19} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="value-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="together-section">
        <div className="site-container together-grid">
          <div className="together-image-wrap">
            <Image
              src="/images/crossway-community.jpg"
              alt="Crossway brings people of different generations together"
              width={1536}
              height={878}
              className="together-image"
            />
            <span className="image-sticker">ALL<br />GENERATIONS</span>
          </div>
          <div className="together-copy">
            <p className="eyebrow eyebrow-dark">BETTER TOGETHER</p>
            <h2>Different ages.<br /><span>One family.</span></h2>
            <p>
              We believe church is richer when everyone has a place — children,
              students, young adults, families and older generations. There is
              wisdom to share, friendship to find and room to grow together.
            </p>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="inline-link">
              See life at Crossway <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section id="sundays" className="sunday-section section-pad">
        <div className="site-container sunday-layout">
          <div className="sunday-intro">
            <p className="eyebrow eyebrow-dark">MAKE SUNDAY YOURS</p>
            <h2>We'd love<br />to meet <span>you.</span></h2>
            <p>Come along, meet some people and share a Sunday with us. No need to have everything figured out before you arrive.</p>
            <a className="button button-dark" href={linktreeUrl} target="_blank" rel="noreferrer">Plan your visit <ArrowRight size={17} /></a>
          </div>
          <div className="visit-panel">
            <div className="visit-panel-top"><span>YOUR SUNDAY AT CROSSWAY</span><span className="visit-badge">YOU'RE INVITED</span></div>
            <div className="visit-detail">
              <span className="visit-icon"><CalendarDays size={21} /></span>
              <div><small>WHEN</small><strong>Every Sunday · 11:00 am</strong></div>
            </div>
            <div className="visit-detail">
              <span className="visit-icon"><MapPin size={21} /></span>
              <div><small>WHERE</small><strong>Odeon Cinema, Screen 8</strong><span>Castletroy, Limerick, Ireland</span></div>
            </div>
            <div className="visit-footer"><span>CHRIST + COMPASSION + COMMUNITY</span><span>01 / 01</span></div>
          </div>
        </div>
      </section>

      <section id="connect" className="connect-section">
        <div className="site-container connect-inner">
          <div>
            <p className="eyebrow">KEEP IN TOUCH</p>
            <h2>There’s more to<br /><span>life together.</span></h2>
            <p>Follow along, catch the latest updates and find your next step with Crossway.</p>
          </div>
          <div className="connect-links">
            <a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={19} /> Instagram <ArrowRight size={17} /></a>
            <a href={weeklyUpdatesUrl} target="_blank" rel="noreferrer"><CalendarDays size={19} /> Weekly announcements <ArrowRight size={17} /></a>
            <a href={linktreeUrl} target="_blank" rel="noreferrer"><UsersRound size={19} /> All our links <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <Image
            src="/images/crossway-wordmark.jpg"
            alt="Crossway — Christ, Compassion, Community"
            width={1536}
            height={512}
            className="footer-wordmark"
          />
          <p>Following Jesus. Making room for everyone.</p>
          <a href="#top" className="back-top">BACK TO TOP ↑</a>
        </div>
        <div className="site-container footer-bottom">
          <span>© {new Date().getFullYear()} Crossway Castletroy</span>
          <span>CHRIST · COMPASSION · COMMUNITY</span>
        </div>
      </footer>
    </main>
  );
}
