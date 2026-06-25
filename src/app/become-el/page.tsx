import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ApplyForm from "@/components/ApplyForm";
import { openRoles } from "@/lib/services";

export const metadata: Metadata = {
  title: "Become EL — Careers",
  description: "Join EL. We're hiring across strategy, creative, digital, production, PR, events and more.",
};

export default function BecomeEL() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Careers</span>
          <h1>Become <em>EL.</em></h1>
          <p>We&apos;re an independent powerhouse building something rare — every advertising discipline under one roof. If you do your craft at a high level and want your work to actually ship, you&apos;ll fit right in.</p>
        </div>
      </section>

      <section className="sec-pad" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Reveal style={{ maxWidth: 700 }}>
            <div className="sec-eyebrow">Why EL</div>
            <h2 className="sec-title">Work that <em>leaves the building.</em></h2>
          </Reveal>
          <div className="why">
            <Reveal className="card"><div className="ic">No silos</div><h3>Every craft in one team</h3><p>Strategy, creative, media and production sit together. Your work connects to the whole, not a slide nobody opens.</p></Reveal>
            <Reveal className="card"><div className="ic">Real ownership</div><h3>Your name on the work</h3><p>Small team, big responsibility. You&apos;ll own projects end to end and see them go live, fast.</p></Reveal>
            <Reveal className="card"><div className="ic">Always sharpening</div><h3>Grow with the agency</h3><p>As EL grows, you grow. Clear paths, real mentorship, and room to lead your department.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="sec-pad">
        <div className="wrap">
          <Reveal style={{ maxWidth: 700 }}>
            <div className="sec-eyebrow">Open Roles</div>
            <h2 className="sec-title">Find your <em>seat.</em></h2>
          </Reveal>
          <Reveal className="roles">
            {openRoles.map((r) => (
              <div className="role" key={r.title}>
                <div>
                  <div className="rtitle">{r.title}</div>
                  <div className="rdept">{r.dept}</div>
                </div>
                <div className="rtype">{r.type}</div>
                <a href="#apply" className="rapply">Apply</a>
              </div>
            ))}
          </Reveal>

          <Reveal><ApplyForm /></Reveal>
        </div>
      </section>
    </>
  );
}
