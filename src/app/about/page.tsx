import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { team } from "@/lib/services";
import { telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "EL is an independent 360° advertising powerhouse, built department by department to deliver every service under one name.",
};

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">About Us</span>
          <h1>One independent <em>powerhouse.</em></h1>
          <p>EL is a 360° advertising company built department by department — so whether you need a brand overhaul, a performance campaign or a billboard by Friday, it all comes from one team that already knows your brand.</p>
        </div>
      </section>

      <section className="sec-pad">
        <div className="wrap two">
          <Reveal>
            <div className="sec-eyebrow">Our Story</div>
            <h2 className="sec-title">Built to end <em>insufficient</em> marketing.</h2>
            <p style={{ marginTop: 24 }}>Most brands juggle a designer here, an ads guy there, a printer somewhere else — and the message gets lost in the gaps. EL was founded on a simple belief: when strategy, creative, media and production sit under one roof, the work gets sharper and the results get faster.</p>
            <p>We are an independent agency with the range of a network and the focus of a boutique. Every department talks to the next, so your brand stays consistent from the first ad to the final activation.</p>
          </Reveal>
          <Reveal>
            <div className="value"><div className="vno">Seen</div><h3>We earn attention</h3><p>Creative and media that cut through the noise and put your brand in front of the right people.</p></div>
            <div className="value"><div className="vno">Remembered</div><h3>We build recognition</h3><p>A consistent identity across every channel, so audiences know you before they need you.</p></div>
            <div className="value" style={{ marginBottom: 0 }}><div className="vno">Chosen</div><h3>We drive the sale</h3><p>Strategy and conversion design that turn recognition into revenue — the only metric that counts.</p></div>
          </Reveal>
        </div>
      </section>

      <div className="bigstat">
        <div className="row">
          <div><div className="num">360°</div><div className="cap">Service coverage</div></div>
          <div><div className="num">9</div><div className="cap">In-house departments</div></div>
          <div><div className="num">1</div><div className="cap">Team, one vision</div></div>
          <div><div className="num">24h</div><div className="cap">Proposal turnaround</div></div>
        </div>
      </div>

      <section className="sec-pad">
        <div className="wrap">
          <Reveal style={{ maxWidth: 760, marginBottom: 10 }}>
            <div className="sec-eyebrow">The Team</div>
            <h2 className="sec-title">Every discipline, <em>under one name.</em></h2>
          </Reveal>
          <div className="team">
            {team.map((t) => (
              <Reveal className="tcard" key={t.name}>
                <div className="tinfo"><h4>{t.name}</h4><span>{t.role}</span></div>
                <div className="count">{t.count}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <h2>Want to see what we can do for <em>your</em> brand?</h2>
        <p>Bring us your goal. We&apos;ll bring the whole team.</p>
        <div className="cta-btns">
          <a href={telHref} className="btn btn-gold">Talk to an Expert →</a>
          <Link href="/become-el" className="btn btn-ghost">Join the Team →</Link>
        </div>
      </section>
    </>
  );
}
