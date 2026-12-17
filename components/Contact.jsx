"use client";
import { useState } from "react";
import { site, socials } from "./data";
import { FORM_KEY } from "./config";
import { Arrow, Reveal, SocialLinks } from "./ui";
import SectionHead from "./SectionHead";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const label = { idle: "Send message", sending: "Sending…", sent: "Message sent ✓", error: "Failed, try WhatsApp" }[status];

  async function submit(e) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const f = new FormData(formEl);
    if (f.get("botcheck")) return; // spam bots fill hidden fields
    const name = String(f.get("name") || "").trim();
    const subject = `Portfolio enquiry${name ? " from " + name : ""}`;
    if (!FORM_KEY) {
      const body = encodeURIComponent(`${f.get("message") || ""}\n\n${name}\n${f.get("email") || ""}`);
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: FORM_KEY, subject, from_name: "Portfolio website", name, email: f.get("email"), service: f.get("service"), message: f.get("message") || "(no message)" }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("sent");
      formEl.reset();
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 5000);
  }

  return (
    <section id="contact" className="sec contact" aria-labelledby="contact-h">
      <div className="container">
        <SectionHead id="contact-h" label="Contact" title="Have a project in mind? Let's talk." lead="Tell me what you need, a website, an automation or both. I usually reply within a day." />
        <div className="contact-grid sec-body">
          <Reveal className="contact-info">
            <p className="contact-status"><span className="dot" aria-hidden /> Available for new projects</p>
            <ul className="contact-rows">
              <li><a href={`mailto:${site.email}`}><span className="cr-k">Email</span><span className="cr-v">{site.email}</span><Arrow size={18} /></a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><span className="cr-k">WhatsApp</span><span className="cr-v">Message me</span><Arrow size={18} /></a></li>
              <li><a href={site.phoneHref}><span className="cr-k">Phone</span><span className="cr-v">{site.phone}</span><Arrow size={18} /></a></li>
              <li><span className="cr-row"><span className="cr-k">Based in</span><span className="cr-v">{site.city}</span><span className="cr-time">UTC+5</span></span></li>
            </ul>
            <SocialLinks items={socials} size={17} />
          </Reveal>
          <Reveal delay={0.08}>
            <form className="contact-form" onSubmit={submit}>
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
              <div className="cf-row">
                <label><span>Your name</span><input name="name" placeholder="Jane Smith" autoComplete="name" required /></label>
                <label><span>Email</span><input name="email" type="email" placeholder="jane@company.com" autoComplete="email" required /></label>
              </div>
              <fieldset className="cf-chips">
                <legend>I need help with</legend>
                {["A website", "CRM & automation", "An AI agent", "Something else"].map((o, i) => (
                  <label key={o} className="chip"><input type="radio" name="service" value={o} defaultChecked={i === 0} /><span>{o}</span></label>
                ))}
              </fieldset>
              <label><span>Message</span><textarea name="message" rows={4} placeholder="A few lines about your project" /></label>
              <button className="btn btn-ink btn-block cf-send" type="submit" disabled={status === "sending"}>
                {label} {status === "idle" && <Arrow size={16} />}
              </button>
              <p className="form-note" aria-live="polite">{status === "sent" ? "Thanks! I'll get back to you soon." : "No spam. Your details are only used to reply."}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
