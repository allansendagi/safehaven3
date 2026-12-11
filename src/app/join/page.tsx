"use client";

import React, { useState } from "react";
import Arrow from "@/components/site/Arrow";

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  organization: "",
  subject: "",
  message: "",
  newsletter: false,
};

const WAYS = [
  ["Host an AI TownSquare", "Bring the dialogue to your city, sector or institution."],
  ["Measure readiness", "Score a society or an organisation against the six pillars."],
  ["Partner on research", "Work with the Readiness Institute on a gap worth closing."],
  ["Publish authority with NOMOS", "Make your laws or policies checkable by the systems that must follow them."],
];

const TEAM = [
  { name: "Allan Sendagi", title: "Founder", location: "Doha, Qatar", email: "allan@safehavenai.world" },
  { name: "Bassel Mahmoud", title: "Global Head of Sales", location: "Dubai, UAE", email: "bassel@nomosprotocol.com" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("sent");
      setFormData(EMPTY);
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  };

  return (
    <main>
      <section className="sh-wrap pt-16 pb-24 md:pt-28 md:pb-32 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <p className="sh-eyebrow">Work with us</p>
          <h1 className="sh-h1 mt-6">Help build the Intelligence Age.</h1>
          <p className="sh-lede mt-8">
            Tell us who you are and what you are trying to do. A person
            reads every message.
          </p>

          <ul className="mt-12">
            {WAYS.map(([name, what]) => (
              <li key={name} className="py-5 border-t border-[var(--line)] last:border-b">
                <p className="font-serif text-xl">{name}</p>
                <p className="text-muted text-[0.98rem] mt-1">{what}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <p className="sh-label">Or write to us directly</p>
            <ul className="mt-4 grid sm:grid-cols-2 gap-8">
              {TEAM.map((p) => (
                <li key={p.email}>
                  <p className="font-serif text-xl">{p.name}</p>
                  <p className="text-muted text-[0.98rem] mt-1">{p.title} · {p.location}</p>
                  <a href={`mailto:${p.email}`} className="text-ink underline underline-offset-4 text-[0.98rem] break-all">
                    {p.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {status === "sent" ? (
            <div className="border-t-2 border-[var(--ink)] pt-8" role="status">
              <h2 className="sh-h2">Thank you.</h2>
              <p className="sh-body mt-5">Your message has reached us. We will reply by email.</p>
            </div>
          ) : (
            <form className="space-y-6 border-t-2 border-[var(--ink)] pt-8" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="sh-label">First name</label>
                  <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} className="sh-field" autoComplete="given-name" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="sh-label">Last name</label>
                  <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} className="sh-field" autoComplete="family-name" required />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="sh-label">Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="sh-field" autoComplete="email" required />
              </div>
              <div>
                <label htmlFor="organization" className="sh-label">Organisation (optional)</label>
                <input type="text" id="organization" name="organization" value={formData.organization} onChange={handleChange} className="sh-field" autoComplete="organization" />
              </div>
              <div>
                <label htmlFor="subject" className="sh-label">What is this about?</label>
                <select id="subject" name="subject" value={formData.subject} onChange={handleChange} className="sh-field" required>
                  <option value="">Please select</option>
                  <option value="partnership">A partnership</option>
                  <option value="general">A general question</option>
                  <option value="media">A media request</option>
                  <option value="support">Support</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="sh-label">Message</label>
                <textarea id="message" name="message" rows={6} value={formData.message} onChange={handleChange} className="sh-field" required />
              </div>
              <label className="flex items-start gap-3 text-[0.95rem] text-muted">
                <input type="checkbox" name="newsletter" checked={formData.newsletter} onChange={handleChange} className="mt-1 h-4 w-4 accent-[var(--ink)]" />
                Send me the Readiness Institute newsletter
              </label>
              <button type="submit" className="sh-btn sh-btn--ink" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"} <Arrow />
              </button>
              {status === "error" && (
                <p className="text-red-700 text-[0.95rem]" role="alert">
                  Your message could not be sent. Please try again, or email us directly.
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
