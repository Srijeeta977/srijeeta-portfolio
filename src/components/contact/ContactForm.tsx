import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Info, Loader2, Send, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

/**
 * Formspree contact form.
 * - Endpoint comes from VITE_FORMSPREE_ID (a public form id, not a secret). No keys in code.
 * - Success is shown ONLY after Formspree answers with a 2xx. Nothing is faked.
 * - If the id is missing the form says so and cannot be submitted.
 * - Spam: hidden honeypot field (`_gotcha`, Formspree's own convention). Also enable Formspree's
 *   built-in spam filtering / reCAPTCHA in the form's settings (see README).
 */
const FORM_ID = (import.meta.env.VITE_FORMSPREE_ID as string | undefined)?.trim();
const ENDPOINT = FORM_ID ? `https://formspree.io/f/${FORM_ID}` : null;

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const LIMITS = { name: [2, 80], subject: [3, 120], message: [10, 2000] } as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ORDER: (keyof Fields)[] = ["name", "email", "subject", "message"];

function validate(f: Fields): Errors {
  const e: Errors = {};
  const name = f.name.trim(), subject = f.subject.trim(), message = f.message.trim(), email = f.email.trim();
  if (name.length < LIMITS.name[0]) e.name = "Please enter your name.";
  else if (name.length > LIMITS.name[1]) e.name = `Please keep your name under ${LIMITS.name[1]} characters.`;
  if (!email) e.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > 254) e.email = "Please enter a valid email address.";
  if (subject.length < LIMITS.subject[0]) e.subject = "Please add a short subject.";
  else if (subject.length > LIMITS.subject[1]) e.subject = `Please keep the subject under ${LIMITS.subject[1]} characters.`;
  if (message.length < LIMITS.message[0]) e.message = `Please write at least ${LIMITS.message[0]} characters.`;
  else if (message.length > LIMITS.message[1]) e.message = `Please keep your message under ${LIMITS.message[1]} characters.`;
  return e;
}

const input =
  "mt-2 w-full rounded-2xl border bg-bg/60 px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-all focus:border-accent focus:shadow-[0_0_0_3px_rgb(79_125_255/0.25)] disabled:opacity-60";

export function ContactForm() {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const honeypot = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    subject: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  };

  const set = (k: keyof Fields) => (ev: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: ev.target.value }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined })); // clear a field's error as soon as it is edited
  };

  // The form disappears on success, so move focus to the confirmation (keyboard and screen-reader users).
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (status === "submitting" || !ENDPOINT) return;

    // Honeypot filled in: a bot. Send nothing and do not claim success.
    if (honeypot.current?.value) {
      setServerError("Your message could not be sent.");
      setStatus("error");
      return;
    }

    const found = validate(fields);
    setErrors(found);
    const firstBad = ORDER.find((k) => found[k]);
    if (firstBad) {
      refs[firstBad].current?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          subject: fields.subject.trim(),
          message: fields.message.trim(),
        }),
        signal: ctrl.signal,
      });
      if (res.ok) {
        setStatus("success");
        setFields({ name: "", email: "", subject: "", message: "" });
        return;
      }
      let detail = "";
      try {
        const data = await res.json();
        detail = Array.isArray(data?.errors) ? data.errors.map((e: { message?: string }) => e.message).filter(Boolean).join(" ") : "";
      } catch { /* non-JSON error body */ }
      setServerError(detail || `The message could not be sent (error ${res.status}).`);
      setStatus("error");
    } catch (err) {
      setServerError(
        (err as Error).name === "AbortError"
          ? "The request timed out. Please try again."
          : "Network error. Please check your connection and try again.",
      );
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        style={{ outline: "none" }}
        className="flex h-full flex-col items-start justify-center gap-4 p-2"
      >
        <CheckCircle2 size={36} aria-hidden className="text-accent-ink" />
        <h3 className="display text-3xl">Message sent</h3>
        <p className="text-muted">Thank you for reaching out. Your message has been delivered and I will reply by email.</p>
        <Button
          variant="outline"
          onClick={() => {
            setStatus("idle");
            requestAnimationFrame(() => refs.name.current?.focus());
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const busy = status === "submitting";
  const field = (k: keyof Fields) => ({
    id: `contact-${k}`,
    name: k,
    value: fields[k],
    onChange: set(k),
    disabled: busy,
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
    className: `${input} ${errors[k] ? "border-danger" : "border-line"}`,
  });
  const label = (k: keyof Fields, text: string) => (
    <label htmlFor={`contact-${k}`} className="text-sm font-semibold">{text}</label>
  );
  const err = (k: keyof Fields) =>
    errors[k] ? <p id={`contact-${k}-error`} className="mt-1.5 text-sm text-danger">{errors[k]}</p> : null;

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="space-y-5">
      {!ENDPOINT && (
        <div role="note" className="flex gap-3 rounded-2xl border border-line bg-accent/[0.08] p-4 text-sm">
          <Info size={18} aria-hidden className="mt-0.5 shrink-0 text-accent-ink" />
          <p>
            The contact form is not connected yet, so messages cannot be sent from here. Please email{" "}
            <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a> or message me on LinkedIn.
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("name", "Name")}
          <input type="text" autoComplete="name" ref={refs.name} {...field("name")} />
          {err("name")}
        </div>
        <div>
          {label("email", "Email")}
          <input type="email" autoComplete="email" ref={refs.email} {...field("email")} />
          {err("email")}
        </div>
      </div>
      <div>
        {label("subject", "Subject")}
        <input type="text" ref={refs.subject} {...field("subject")} />
        {err("subject")}
      </div>
      <div>
        <div className="flex items-baseline justify-between">
          {label("message", "Message")}
          <span className="text-xs text-muted" aria-hidden>{fields.message.length}/{LIMITS.message[1]}</span>
        </div>
        <textarea rows={6} ref={refs.message} {...field("message")} className={`${field("message").className} resize-y`} />
        {err("message")}
      </div>

      {/* Honeypot: invisible to people and assistive tech; bots tend to fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input ref={honeypot} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {status === "error" && (
        <div role="alert" className="flex gap-3 rounded-2xl border border-danger/60 p-4 text-sm">
          <TriangleAlert size={18} aria-hidden className="mt-0.5 shrink-0 text-danger" />
          <p>
            {serverError} You can also email{" "}
            <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      )}

      <Button type="submit" disabled={busy || !ENDPOINT} icon={busy ? <Loader2 size={16} aria-hidden className="animate-spin" /> : <Send size={16} aria-hidden />}>
        {busy ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
