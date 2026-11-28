"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const empty = { name: "", email: "", company: "", message: "" };

export default function ContactForm({ source = "home" }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const update = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    const next = {};
    if (!values.name.trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10) next.message = "A sentence or two helps us reply properly.";
    if (Object.keys(next).length) {
      setErrors(next);
      form.querySelector(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: form.elements.website.value,
          startedAt: startedAt.current,
          source,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("sent");
        setValues(empty);
        return;
      }
      if (data.fields) {
        setErrors(data.fields);
        setStatus("idle");
        return;
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="card p-8 sm:p-10 text-center" role="status">
        <span className="icon-tile mx-auto mb-6 h-14! w-14!">
          <CheckCircle2 size={28} strokeWidth={2} aria-hidden="true" />
        </span>
        <h3 className="text-[22px] mb-2">Message sent</h3>
        <p className="text-slate mb-6">Thanks for reaching out. We&apos;ll reply to your email soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-secondary px-6 py-3">
          Send another message
        </button>
      </div>
    );
  }

  const fallbackText = `Hi Trevolk, I'm ${values.name || "..."}${values.company ? ` from ${values.company}` : ""}. ${values.message}`.trim();

  return (
    <form onSubmit={onSubmit} noValidate className="card relative p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${source}-name`} name="name" label="Your name" autoComplete="name" value={values.name} onChange={update("name")} error={errors.name} />
        <Field id={`${source}-email`} name="email" type="email" label="Email address" autoComplete="email" value={values.email} onChange={update("email")} error={errors.email} />
        <div className="sm:col-span-2">
          <Field id={`${source}-company`} name="company" label="Company" optional autoComplete="organization" value={values.company} onChange={update("company")} />
        </div>
        <div className="sm:col-span-2">
          <Field id={`${source}-message`} name="message" label="Your message" textarea placeholder="For example: we answer the same 20 questions on WhatsApp every day." value={values.message} onChange={update("message")} error={errors.message} />
        </div>
      </div>

      {/* Honeypot, hidden from people and screen readers */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary arrow-link mt-8 inline-flex w-full items-center justify-center gap-2 px-8 py-4 disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <LoaderCircle size={20} strokeWidth={2} className="animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          <>
            Send message
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </>
        )}
      </button>

      <div aria-live="polite">
        {status === "failed" && (
          <div className="mt-6 rounded-button border border-[#F3E4C2] bg-cream p-4 text-sm text-navy">
            <p className="mb-3">Sorry, the message didn&apos;t go through. You can send the same message on WhatsApp instead.</p>
            <a href={whatsappLink(fallbackText)} target="_blank" rel="noopener noreferrer" className="text-link">
              <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
              Send on WhatsApp
            </a>
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-slate">
        We only use your details to reply. See our <a href="/privacy" className="underline underline-offset-2 hover:text-cobalt">privacy policy</a>.
      </p>
    </form>
  );
}

function Field({ id, label, optional, textarea, error, ...props }) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    className: "field",
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": error ? errorId : undefined,
    ...props,
  };
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      {textarea ? <textarea rows={5} {...shared} className="field resize-y min-h-32" /> : <input type={props.type || "text"} {...shared} />}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-[#dc2626]">
          {error}
        </p>
      )}
    </div>
  );
}
