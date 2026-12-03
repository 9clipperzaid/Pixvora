"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

type Fields = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter an email like name@example.com.";
  if (f.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  return e;
}

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", topic: "Contributor", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    // TODO: send `fields` to your backend or form service (e.g. a Next.js route handler).
    setSent(true);
  };

  if (sent) {
    return (
      <div className="success" role="status">
        <CheckCircle2 size={28} aria-hidden />
        <h2 style={{ fontSize: "1.25rem" }}>Thanks, {fields.name.split(" ")[0]}!</h2>
        <p className="muted">Your message has been received. We&apos;ll reply to {fields.email}.</p>
      </div>
    );
  }

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span id={`${k}-error`} className="error"><AlertCircle size={14} aria-hidden />{errors[k]}</span>
    ) : null;

  return (
    <form ref={formRef} className="form" noValidate onSubmit={onSubmit}>
      <div className="form__row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" className="input" autoComplete="name" value={fields.name} onChange={set("name")}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" className="input" autoComplete="email" value={fields.email} onChange={set("email")}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {err("email")}
        </div>
      </div>
      <div className="field">
        <label htmlFor="topic">Topic</label>
        <select id="topic" className="input" value={fields.topic} onChange={set("topic")}>
          <option>Contributor</option>
          <option>Teams &amp; licensing</option>
          <option>Support</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" className="input" value={fields.message} onChange={set("message")}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : "message-hint"} />
        {errors.message ? err("message") : <span id="message-hint" className="hint">Contributors: include a link to your portfolio.</span>}
      </div>
      <button type="submit" className="btn btn--accent btn--lg">Send message</button>
    </form>
  );
}
