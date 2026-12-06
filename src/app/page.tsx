import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarDays, Heart, MapPin, Menu } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Christ",
    text: "Jesus is at the centre of who we are, shaping our faith, our hope and the way we live.",
  },
  {
    icon: Heart,
    title: "Compassion",
    text: "We want to reflect the love of Jesus through practical care, generosity and service.",
  },
  {
    icon: Heart,
    title: "Community",
    text: "We believe faith grows as we gather, encourage one another and make room for everyone.",
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="absolute inset-x-0 top-0 z-10 border-b border-white/15 text-white">
        <div className="container-shell flex h-[82px] items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="Crossway home">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/60 text-sm font-bold tracking-tight">C</span>
            <span>
              <span className="block text-[15px] font-semibold tracking-[.2em]">CROSSWAY</span>
              <span className="mt-0.5 block text-[9px] tracking-[.25em] text-white/70">CASTLETROY</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-[13px] text-white/85 md:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#gather" className="transition hover:text-white">Gatherings</a>
            <a href="#beliefs" className="transition hover:text-white">Our values</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
            <Link href="/members" className="rounded-full border border-white/50 px-5 py-2.5 text-white transition hover:bg-white hover:text-[#18392c]">Members</Link>
          </nav>
          <button className="md:hidden" aria-label="Open navigation menu" type="button">
            <Menu size={23} />
          </button>
        </div>
      </header>

      <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#1d352b] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(180,198,174,.22),transparent_38%),linear-gradient(115deg,#172b23_0%,#284b3b_58%,#526c58_100%)]" />
        <div className="absolute -right-20 top-28 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-2 top-48 h-[360px] w-[360px] rounded-full border border-white/10" />
        <div className="container-shell relative z-[1] pb-16 pt-36">
          <p className="eyebrow !text-[#c2d2c3]">A church in Castletroy, Limerick</p>
          <h1 className="mt-7 max-w-[760px] text-5xl font-medium leading-[1.08] tracking-[-.045em] sm:text-6xl md:text-7xl">
            Following Jesus.<br />
            <span className="text-[#c6d5c7]">Finding community.</span>
          </h1>
          <p className="mt-7 max-w-[510px] text-base leading-7 text-white/75 sm:text-lg">
            A place to belong, grow in faith and discover how we can make a difference together.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#gather" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#1d3d2e] transition hover:bg-[#e8eee8]">
              Plan your visit <ArrowRight size={16} />
            </a>
            <a href="#about" className="inline-flex items-center gap-3 rounded-full border border-white/35 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
              Discover Crossway
            </a>
          </div>
          <div className="mt-24 flex items-center gap-3 text-xs tracking-wide text-white/60">
            <span className="h-px w-9 bg-white/40" /> CHRIST · COMPASSION · COMMUNITY
          </div>
        </div>
        <a href="#about" aria-label="Scroll to about Crossway" className="absolute bottom-8 right-8 grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white/80 transition hover:bg-white/10">
          <ArrowDown size={18} />
        </a>
      </section>

      <section id="about" className="py-24 sm:py-28">
        <div className="container-shell grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-24">
          <div>
            <p className="eyebrow">Welcome to Crossway</p>
            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-.04em] sm:text-5xl">A community learning to live the way of Jesus.</h2>
          </div>
          <div className="pt-1">
            <p className="max-w-[620px] text-lg leading-8 text-[#5d6b62]">
              Crossway is a church community in Castletroy, Limerick. Wherever you are on your journey of faith, you are welcome to come along, meet people and explore what it means to follow Jesus.
            </p>
            <a href="#beliefs" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#214b3a] hover:gap-3">
              Get to know us <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="beliefs" className="border-y border-[#e4e9e4] bg-[#eef2eb] py-20 sm:py-24">
        <div className="container-shell">
          <div className="max-w-xl">
            <p className="eyebrow">What shapes us</p>
            <h2 className="mt-4 text-4xl font-medium tracking-[-.04em]">Three words. One shared purpose.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="rounded-2xl border border-[#dfe6dd] bg-[#f8faf7] p-8">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e8eee6] text-[#315b46]"><Icon size={19} /></span>
                <p className="mt-8 text-xs font-semibold tracking-[.16em] text-[#7b897f]">0{index + 1}</p>
                <h3 className="mt-2 text-2xl font-medium">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#66746a]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gather" className="py-24 sm:py-28">
        <div className="container-shell grid items-center gap-12 md:grid-cols-[1fr_.85fr] md:gap-20">
          <div>
            <p className="eyebrow">Come as you are</p>
            <h2 className="mt-4 text-4xl font-medium tracking-[-.04em] sm:text-5xl">There is a place for you here.</h2>
            <p className="mt-6 max-w-lg leading-8 text-[#66746a]">
              Join us on Sunday. Whether it is your first time at church or you have been part of a church family for years, we would love to meet you.
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <CalendarDays className="mt-1 text-[#315b46]" size={20} />
                <div><p className="font-semibold">Sunday gathering</p><p className="mt-1 text-sm text-[#718076]">11:00 am</p></div>
              </div>
              <div className="flex gap-4">
                <MapPin className="mt-1 text-[#315b46]" size={20} />
                <div><p className="font-semibold">Odeon Cinema, Screen 8</p><p className="mt-1 text-sm text-[#718076]">Castletroy, Limerick, Ireland</p></div>
              </div>
            </div>
            <a href="#contact" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#214b3a] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#18392c]">
              Ask us a question <ArrowRight size={16} />
            </a>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-[linear-gradient(145deg,#d9e3d8,#a8bba9_55%,#6e8b75)] p-8">
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-white/40" />
            <div className="absolute -right-2 top-10 h-48 w-48 rounded-full border border-white/40" />
            <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/50 bg-white/55 p-6 backdrop-blur-sm">
              <p className="eyebrow">Your Sunday starts here</p>
              <p className="mt-3 text-2xl font-medium tracking-tight text-[#234333]">Come and be part of the story.</p>
              <p className="mt-2 text-sm text-[#52685a]">We look forward to welcoming you.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#1d352b] py-20 text-white">
        <div className="container-shell flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="eyebrow !text-[#b8cbbb]">Stay connected</p>
            <h2 className="mt-4 max-w-xl text-4xl font-medium tracking-[-.04em] sm:text-5xl">We would love to hear from you.</h2>
            <p className="mt-5 max-w-lg leading-7 text-white/65">Have a question, want to visit or find out how to get involved? Get in touch with the Crossway community.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.instagram.com/crossway.castletroy/" target="_blank" rel="noreferrer" className="rounded-full border border-white/35 px-6 py-3 text-sm transition hover:bg-white/10">Instagram</a>
            <a href="https://linktr.ee/crosswaycastletroy" target="_blank" rel="noreferrer" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1d3d2e] transition hover:bg-[#e8eee8]">All our links <ArrowRight className="ml-2 inline" size={15} /></a>
          </div>
        </div>
      </section>

      <footer className="bg-[#172b23] py-7 text-white/50">
        <div className="container-shell flex flex-col justify-between gap-3 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Crossway Castletroy. All rights reserved.</p>
          <p>Christ · Compassion · Community</p>
        </div>
      </footer>
    </main>
  );
}
