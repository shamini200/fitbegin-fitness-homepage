"use client";
import {useState} from "react";

const explore = ["Fleet Gallery", "Signature Routes", "Concierge", "Sustainability"];
const company = ["About Us", "Press & Awards", "Privacy Policy", "Term & Condition"];

export default function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer id="contact" className="sitefoot">
      <div className="foot-main">
        <div>
          <h2 className="foot-brand">FITBEGIN</h2>
          <p>Curated journeys, cinematic cars, concierge drivers—engineered for bold, confident explorers.</p>
          <div className="fleet"><i /><div><small>LIVE FLEET STATUS</small><em>48 cities</em><b>active now</b></div></div>
          <div className="socials">{["IG", "in", "Bē"].map((s) => <a key={s} href="#contact">{s}</a>)}</div>
        </div>
        {[["EXPLORE", explore], ["COMPANY", company]].map(([title, list]) => (
          <div key={title as string}>
            <h3>{title}</h3>
            {(list as string[]).map((l) => <a className="foot-link" key={l} href="#contact">{l}</a>)}
          </div>
        ))}
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); }}>
          <h3>SIGNAL ALERTS</h3>
          <p>Drop your email for crew-only dropoffs, prototype reveals, and midnight road calls.</p>
          <div className="notify">
            <input suppressHydrationWarning type="email" required aria-label="Email" placeholder="you@email.com" />
            <button suppressHydrationWarning>Notify</button>
          </div>
          <small>No spam. Just bespoke invites and route whispers.</small>
          {sent && <p role="status">Demo only: your email was not saved.</p>}
        </form>
      </div>
      <div className="foot-bottom">
        <span>© 2026 FitBegin. Crafted for motion over stasis.</span>
        <span>Need a bespoke route? <a href="#contact">Request a curator call</a></span>
      </div>
    </footer>
  );
}
