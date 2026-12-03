"use client";

import { useRef, useState, type FormEvent } from "react";

type Fields = { name: string; email: string; type: string; budget: string; message: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm() {
  const [f, setF] = useState<Fields>({ name: "", email: "", type: "New website", budget: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (k in errors) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (!f.name.trim()) er.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email = "That email doesn't look right. Try name@company.com.";
    if (f.message.trim().length < 10) er.message = "A sentence or two about the project, please.";
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    // TODO: send `f` to your inbox, e.g. a Next.js route handler + an email or form service.
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" style={{ display: "grid", gap: 16 }}>
        <p className="closing">Thanks, {f.name.split(" ")[0]}.</p>
        <p className="big dim">Your message is in. I&apos;ll reply to {f.email}.</p>
      </div>
    );
  }

  const field = (k: "name" | "email", label: string, type = "text", auto?: string) => (
    <div className="field">
      <label htmlFor={k} className="label">{label}</label>
      <input id={k} type={type} className="input" autoComplete={auto} value={f[k]} onChange={set(k)}
        aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-error` : undefined} />
      {errors[k] && <span id={`${k}-error`} className="error">{errors[k]}</span>}
    </div>
  );

  return (
    <form ref={formRef} className="form" noValidate onSubmit={onSubmit}>
      {field("name", "Name", "text", "name")}
      {field("email", "Email", "email", "email")}
      <div className="field">
        <label htmlFor="type" className="label">What do you need?</label>
        <select id="type" className="input" value={f.type} onChange={set("type")}>
          <option>New website</option>
          <option>Web app</option>
          <option>Redesign</option>
          <option>Design system</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="budget" className="label">Budget (optional)</label>
        <select id="budget" className="input" value={f.budget} onChange={set("budget")}>
          <option value="">Not sure yet</option>
          <option>Under $5k</option>
          <option>$5k – $15k</option>
          <option>$15k – $40k</option>
          <option>$40k+</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="message" className="label">About the project</label>
        <textarea id="message" className="input" value={f.message} onChange={set("message")}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
        {errors.message && <span id="message-error" className="error">{errors.message}</span>}
      </div>
      <button type="submit" className="submit btn">Send message ↗</button>
    </form>
  );
}
