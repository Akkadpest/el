"use client";
import { useState } from "react";

const depts = [
  "Leadership & Sales","Strategy","Account Management","Creative & Branding",
  "Digital Marketing","Production","PR & Influencer","Event Management",
  "Printing & Signage","Finance & Admin","Other",
];

export default function ApplyForm() {
  const [sent, setSent] = useState(false);
  return (
    <div className="apply" id="apply">
      <h3>Apply to join EL</h3>
      <p className="sub">Don&apos;t see your exact role? Send it anyway — we hire for talent first.</p>
      <div className="fgrid">
        <div className="field"><label>Full name</label><input type="text" placeholder="Your name" /></div>
        <div className="field"><label>Email</label><input type="email" placeholder="your@email.com" /></div>
        <div className="field"><label>Phone</label><input type="tel" placeholder="+971 ..." /></div>
        <div className="field"><label>Role you want</label>
          <select>{depts.map((d) => <option key={d}>{d}</option>)}</select>
        </div>
        <div className="field full"><label>Portfolio / LinkedIn link</label><input type="url" placeholder="https://..." /></div>
        <div className="field full"><label>Tell us why EL</label><textarea placeholder="A few lines about you and your best work." /></div>
      </div>
      <button
        className="btn btn-gold"
        style={{ marginTop: 10 }}
        onClick={() => setSent(true)}
      >
        {sent ? "Application Sent ✓" : "Send Application →"}
      </button>
    </div>
  );
}
