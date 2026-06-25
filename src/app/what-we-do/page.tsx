import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";
import { telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "What We Do",
  description: "EL's full 360° service offering: strategy, creative, branding, digital, social, production, PR, events, signage and print.",
};

export default function WhatWeDo() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">What We Do</span>
          <h1>One agency. <em>Nine</em> departments. Every service your brand needs.</h1>
          <p>From the first strategy session to the billboard on the highway, EL covers the full 360° — so your message stays consistent, everywhere your customer looks.</p>
        </div>
      </section>

      <section className="sec-pad">
        <div className="wrap">
          {services.map((s) => (
            <Reveal className="dept" key={s.no}>
              <div className="dept-no">{s.no}</div>
              <div>
                <h3>{s.title}</h3>
                <p className="lead">{s.lead}</p>
                <div className="tags">
                  {s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <h2>Not sure which service you need? <em>Let&apos;s find out together.</em></h2>
        <p>Tell us your goal. We&apos;ll recommend the exact mix of services to reach it.</p>
        <div className="cta-btns">
          <a href={telHref} className="btn btn-gold">Talk to an Expert →</a>
          <Link href="/about" className="btn btn-ghost">About EL →</Link>
        </div>
      </section>
    </>
  );
}
