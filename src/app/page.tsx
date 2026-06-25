import Link from "next/link";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";
import { telHref } from "@/lib/site";

const tickerItems = ["Strategy","Creative","Branding","Digital","Social","Production","PR & Influence","Events","Signage & Print"];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"><div className="grain" /></div>
        <div className="giant-el">El</div>
        <div className="hero-inner">
          <span className="eyebrow">360° Advertising Company</span>
          <h1 className="h1">Are You Done With <em>Insufficient</em> Marketing?</h1>
          <p className="h2-sub">From digital presence to POS materials, BTL campaigns, and product activation — we help your brand get seen, remembered, and chosen.</p>
          <div className="hero-btns">
            <a href={telHref} className="btn btn-gold">Talk to an Expert <span className="arrow">→</span></a>
            <Link href="/what-we-do" className="btn btn-ghost">What We Do <span className="arrow">→</span></Link>
          </div>
        </div>
        <div className="scroll-cue"><span>Scroll</span><span className="bar" /></div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      {/* STATS */}
      <section className="sec-pad" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Reveal className="stats">
            <div className="stat"><div className="num">9</div><div className="cap">Departments, one roof</div></div>
            <div className="stat"><div className="num">360°</div><div className="cap">Full-funnel coverage</div></div>
            <div className="stat"><div className="num">100%</div><div className="cap">In-house production</div></div>
            <div className="stat"><div className="num">24h</div><div className="cap">Proposal turnaround</div></div>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="sec-pad" id="services" style={{ paddingTop: 130 }}>
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="sec-eyebrow">What We Do</div>
            <h2 className="sec-title">Every service your brand needs — <em>under one name.</em></h2>
          </Reveal>
          <div className="services">
            {services.map((s) => (
              <Reveal as={Link as never} key={s.no} href="/what-we-do" className="svc">
                <div className="svc-no">{s.no}</div>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="more">Explore →</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULA */}
      <section className="formula sec-pad">
        <div className="wrap">
          <Reveal className="sec-head" style={{ textAlign: "center", margin: "0 auto 56px" }}>
            <div className="sec-eyebrow" style={{ justifyContent: "center" }}>The EL Formula</div>
            <h2 className="sec-title">The simple math behind <em>growth.</em></h2>
          </Reveal>
          <Reveal>
            <div className="formula-row">
              <span className="fchip g">Traffic</span><span className="fplus">+</span>
              <span className="fchip g">Market</span><span className="fplus">+</span>
              <span className="fchip g">Story</span>
            </div>
            <div className="fequals">=</div>
            <div className="fresult">Revenue.</div>
            <p className="formula-note">We give you traffic. We give you the market. We give you the reason they buy.</p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band" id="contact">
        <h2>Let&apos;s make your brand the one they <em>choose.</em></h2>
        <p>Tell us where you are today. We&apos;ll show you where EL can take you.</p>
        <div className="cta-btns">
          <a href={telHref} className="btn btn-gold">Talk to an Expert <span className="arrow">→</span></a>
          <Link href="/what-we-do" className="btn btn-ghost">See What We Do <span className="arrow">→</span></Link>
        </div>
      </section>
    </>
  );
}
