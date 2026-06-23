"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const reasons = [
  "I want to learn more about your services",
  "I'm ready to get started",
  "I took the intake quiz and want to discuss my results",
  "I have a specific process problem to solve",
  "Something else",
];

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    business_name: "",
    reason: "",
    message: "",
  });

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.first_name || !form.last_name || !form.email || !form.reason || !form.message) return;

    setState("submitting");
    try {
      const { error } = await supabase.from("contact_submissions").insert({
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        business_name: form.business_name || null,
        reason: form.reason,
        message: form.message,
      });

      if (error) throw error;
      setState("success");
    } catch (err) {
      console.error("Contact form error:", err);
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="max-w-2xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="text-4xl mb-6">✓</div>
        <h1 className="font-fraunces text-2xl font-semibold text-navy mb-3">
          Message received.
        </h1>
        <p className="text-sm text-navy/55 leading-relaxed">
          Thanks for reaching out. I respond to every message within one business
          day and look forward to learning more about your business.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 pt-16 pb-16">
      <p className="text-[11px] font-medium tracking-[1.2px] uppercase text-amber-brand mb-3">
        Contact
      </p>
      <h1 className="font-fraunces text-2xl font-semibold text-navy mb-2">
        Let's talk about your business.
      </h1>
      <p className="text-sm text-navy/55 leading-relaxed mb-1">
        I work with small business owners across the Greater Grand Rapids area.
      </p>
      <p className="text-sm text-amber-brand font-medium flex items-center gap-1.5 mb-8">
        <span>📍</span>
        Grand Rapids · Kentwood · Wyoming · Grandville · Rockford · Ada · Lowell and surrounding communities
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">First name *</label>
            <input
              type="text"
              required
              placeholder="Jane"
              value={form.first_name}
              onChange={update("first_name")}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Last name *</label>
            <input
              type="text"
              required
              placeholder="Smith"
              value={form.last_name}
              onChange={update("last_name")}
              className="form-input"
            />
          </div>
        </div>

        <div>
          <label className="form-label">Email address *</label>
          <input
            type="email"
            required
            placeholder="jane@yourbusiness.com"
            value={form.email}
            onChange={update("email")}
            className="form-input"
          />
        </div>

        <div>
          <label className="form-label">Business name</label>
          <input
            type="text"
            placeholder="Smith Plumbing Co."
            value={form.business_name}
            onChange={update("business_name")}
            className="form-input"
          />
        </div>

        <div>
          <label className="form-label">What can I help with? *</label>
          <select
            required
            value={form.reason}
            onChange={update("reason")}
            className="form-input"
          >
            <option value="" disabled>Select a reason…</option>
            {reasons.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label">Tell me a little about your situation *</label>
          <textarea
            required
            rows={5}
            placeholder="What's going on in your business? What do you wish was working better?"
            value={form.message}
            onChange={update("message")}
            className="form-input resize-none"
          />
        </div>

        {state === "error" && (
          <p className="text-sm text-red-600">
            Something went wrong — please try again or email me directly at inbox@streamline-gr.com.
          </p>
        )}

        <button
          type="submit"
          disabled={state === "submitting"}
          className="btn-primary w-full py-3 text-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state === "submitting" ? "Sending…" : "Send message"}
        </button>

        <p className="text-xs text-navy/35 text-center">
          I respond to every message within one business day.
        </p>
      </form>
    </div>
  );
}
