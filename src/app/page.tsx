import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  HeartHandshake,
  MapPin,
  Menu,
  UsersRound,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Christ",
    description:
      "Jesus is at the centre of who we are, shaping our faith, our hope and the way we live.",
    icon: HeartHandshake,
  },
  {
    number: "02",
    title: "Compassion",
    description:
      "We want to reflect the love of Jesus through practical care, generosity and service.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Community",
    description:
      "We believe faith grows as we gather, encourage one another and make room for everyone.",
    icon: UsersRound,
  },
];

const instagramUrl = "https://www.instagram.com/crossway.castletroy/";
const linktreeUrl = "https://linktr.ee/crosswaycastletroy";
const weeklyUpdatesUrl =
  "https://mailchi.mp/56c0ffb65572/crossway-weekly-announcements";

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <div className="container-shell header-inner">
          <Link href="/" className="brand-link" aria-label="Crossway Castletroy home">
            <Image
              src="/images/crossway-wordmark.jpg"
              alt="Crossway — Christ, Compassion, Community"
              width={420}
              height={140}
              priority
              className="header-logo"
            />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#values">Our heart</a>
            <a href="#sundays">Sundays</a>
            <a href="#connect">Connect</a>
            <Link href="/members" className="nav-member">Members</Link>
          </nav>

          <details className="mobile-menu">
            <summary aria-label="Open navigation menu"><Menu size={23} /></summary>
            <nav aria-label="Mobile navigation">
              <a href="#about">About</a>
              <a href="#values">Our heart</a>
              <a href="#sundays">Sundays</a>
              <a href="#connect">Connect</a>
              <Link href="/members">Members</Link>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow hero-glow-orange" />
        <div className="hero-glow hero-glow-blue" />
        <div className="container-shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">
              A church in Castletroy, Limerick
            </p>
            <h1>
              A place to belong.
              <span>A life centred on Jesus.</span>
            </h1>
            <p className="hero-description">
              We are Crossway — a community growing in Christ, showing compassion
              and finding life together.
            </p>
            <div className="hero-actions">
              <a href="#sundays" className="button button-light">
                Plan your visit <ArrowRight size={17} />
              </a>
              <a href="#about" className="button button-outline">
                Discover Crossway
              </a>
            </div>
            <div className="hero-signature">
              <span />
              CHRIST <b>+</b> COMPASSION <b>+</b> COMMUNITY
            </div>
          </div>

          <div className="hero-art" aria-label="Crossway community logo">
            <Image
              src="/images/crossway-community.jpg"
              alt="Crossway community — people of different generations together"
              width={1842}
              height={1383}
              priority
              className="community-logo"
            />
          </div>
          <a href="#about" className="scroll-cue" aria-label="Scroll to About">
            <ArrowDown size={18} />
          </a>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container-shell about-grid">
          <div>
            <p className="eyebrow">Welcome to Crossway</p>
            <h2 className="section-heading">
              More than a Sunday.
              <span>A community for the journey.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              Crossway is a church community in Castletroy, Limerick. Wherever
              you are on your journey of faith, you are welcome to come along,
              meet people and explore what it means to follow Jesus.
            </p>
            <a href="#sundays" className="text-link">
              Come and meet us <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section id="values" className="values-section">
        <div className="container-shell">
          <div className="section-intro">
            <p className="eyebrow">The heart of Crossway</p>
            <h2 className="section-heading">
              Three words.
              <span>One shared purpose.</span>
            </h2>
            <p>
              Our name and our life together are shaped by three simple
              commitments.
            </p>
          </div>

          <div className="values-grid">
            {values.map(({ number, title, description, icon: Icon }, index) => (
              <article className={`value-card value-card-${index + 1}`} key={title}>
                <div className="value-card-top">
                  <span className="value-icon"><Icon size={21} /></span>
                  <span className="value-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="value-accent" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sundays" className="section sunday-section">
        <div className="container-shell sunday-grid">
          <div className="sunday-copy">
            <p className="eyebrow">You are invited</p>
            <h2 className="section-heading">
              Your Sunday.
              <span>Your place at Crossway.</span>
            </h2>
            <p className="sunday-description">
              Join us for our Sunday gathering. Whether it is your first time
              at church or you have been part of a church family for years,
              we would love to meet you.
            </p>
            <div className="gathering-details">
              <div className="detail-row">
                <span className="detail-icon"><CalendarDays size={20} /></span>
                <div>
                  <strong>Sunday gathering</strong>
                  <span>11:00 am</span>
                </div>
              </div>
              <div className="detail-row">
                <span className="detail-icon"><MapPin size={20} /></span>
                <div>
                  <strong>Odeon Cinema, Screen 8</strong>
                  <span>Castletroy, Limerick, Ireland</span>
                </div>
              </div>
            </div>
            <a href={linktreeUrl} target="_blank" rel="noreferrer" className="button button-dark">
              Plan your visit <ArrowRight size={17} />
            </a>
          </div>

          <div className="sunday-card">
            <div className="sunday-card-mark">C<span>+</span></div>
            <p className="sunday-card-kicker">CHRIST · COMPASSION · COMMUNITY</p>
            <h3>Come as you are.</h3>
            <p>There is a place for you here.</p>
            <div className="sunday-card-line" />
            <span className="sunday-card-time">SUNDAYS · 11:00 AM</span>
          </div>
        </div>
      </section>

      <section id="connect" className="connect-section">
        <div className="container-shell connect-layout">
          <div>
            <p className="eyebrow eyebrow-light">Stay connected</p>
            <h2>Life is better together.</h2>
            <p>
              Follow what is happening at Crossway, catch up on weekly
              announcements and find ways to get involved.
            </p>
          </div>
          <div className="connect-actions">
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="button button-outline">
              Instagram <ArrowRight size={17} />
            </a>
            <a href={weeklyUpdatesUrl} target="_blank" rel="noreferrer" className="button button-light">
              Weekly updates <ArrowRight size={17} />
            </a>
            <a href={linktreeUrl} target="_blank" rel="noreferrer" className="connect-all-links">
              All Crossway links
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container-shell footer-inner">
          <Image
            src="/images/crossway-wordmark.jpg"
            alt="Crossway — Christ, Compassion, Community"
            width={300}
            height={100}
            className="footer-logo"
          />
          <p>© {new Date().getFullYear()} Crossway Castletroy. All rights reserved.</p>
          <a href="#top" className="footer-top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
