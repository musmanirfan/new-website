"use client";
import { useState } from "react";
import { site, socials } from "./data";
import { FORM_KEY } from "./config";
import { Arrow, Icon, SocialLinks } from "./ui";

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
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-box">
        <div className="contact-info">
          <p className="eyebrow eyebrow-dark">Contact</p>
          <h2 className="h2">Have a project in mind? Let's talk.</h2>
          <p className="contact-lead">Tell me what you need, a website, an automation or both. I usually reply within a day.</p>
          <ul className="contact-list">
            <li><a href={`mailto:${site.email}`}><Icon name="Mail" size={18} />{site.email}</a></li>
            <li><a href={site.phoneHref}><Icon name="Phone" size={18} />{site.phone}</a></li>
            <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="WhatsApp" size={18} />WhatsApp me</a></li>
            <li><span><Icon name="Pin" size={18} />{site.city}</span></li>
          </ul>
          <SocialLinks items={socials} size={17} />
        </div>
        <form className="contact-form" onSubmit={submit}>
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
          <label><span>Your name</span><input name="name" placeholder="Jane Smith" autoComplete="name" required /></label>
          <label><span>Email</span><input name="email" type="email" placeholder="jane@company.com" autoComplete="email" required /></label>
          <label>
            <span>I need help with</span>
            <select name="service" defaultValue="A website">
              <option>A website</option>
              <option>CRM & automation</option>
              <option>An AI agent</option>
              <option>Something else</option>
            </select>
          </label>
          <label><span>Message</span><textarea name="message" rows={4} placeholder="A few lines about your project" /></label>
          <button className="btn btn-accent btn-block" type="submit" disabled={status === "sending"}>
            {label} {status === "idle" && <Arrow size={16} />}
          </button>
          <p className="form-note" aria-live="polite">{status === "sent" ? "Thanks! I'll get back to you soon." : "No spam. Your details are only used to reply."}</p>
        </form>
        </div>
      </div>
    </section>
  );
}
