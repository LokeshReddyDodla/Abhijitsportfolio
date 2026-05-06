import { useState, useMemo, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Phone, MapPin, Clock } from "lucide-react";
import { profile } from "../data/profile";

type FormState = {
  name: string;
  phone: string;
  email: string;
  reason: string;
  location: string;
  preferred: string;
  notes: string;
  consent: boolean;
};

const empty: FormState = {
  name: "",
  phone: "",
  email: "",
  reason: "",
  location: "AiHealth Clinic (RMV)",
  preferred: "",
  notes: "",
  consent: false,
};

export default function BookingSection() {
  const [state, setState] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setState((s) => ({ ...s, [k]: v }));

  const { minDate, maxDate } = useMemo(() => {
    const today = new Date();
    const max = new Date(); max.setDate(max.getDate() + 14);
    const fmt = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    return { minDate: fmt(today), maxDate: fmt(max) };
  }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (state.name.trim().length < 2) errs.name = "Please enter your full name.";
    if (!/^\+?[\d\s-]{10,}$/.test(state.phone)) errs.phone = "Please enter a valid phone number.";
    if (state.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) errs.email = "Please enter a valid email.";
    if (!state.reason) errs.reason = "Please pick a reason.";
    if (!state.preferred) errs.preferred = "Please pick a preferred date and time.";
    if (!state.consent) errs.consent = "Please consent to be contacted.";

    if (Object.keys(errs).length) {
      setErrors(errs);
      requestAnimationFrame(() => {
        const firstKey = Object.keys(errs)[0];
        const el = document.getElementById(firstKey);
        el?.focus();
      });
      return;
    }
    setErrors({});
    setSubmitting(true);
    // TODO: POST to a serverless endpoint (Vercel function, Resend, Formspree).
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="book" className="bg-gradient-to-b from-brand-tint via-white to-white py-16 md:py-24 scroll-mt-20">
      <div className="container-page">
        <header className="mb-10 md:mb-12">
          <span className="eyebrow">Book a consultation</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-bold text-ink-900">
            Let's get you on the calendar
          </h2>
          <p className="mt-3 text-[17px] text-ink-500 leading-relaxed max-w-2xl">
            Tell us a little about why you want to see Dr. Bhograj. The clinic will contact you to confirm a slot — usually within one working day.
          </p>
        </header>

        {submitted ? (
          <div className="max-w-2xl">
            <div className="card p-8 text-center">
              <span className="inline-grid place-items-center w-14 h-14 rounded-full bg-success/10 text-success mb-4">
                <CheckCircle2 size={32} />
              </span>
              <h3 className="text-[24px] font-bold text-ink-900">Request received</h3>
              <p className="mt-3 text-[16px] text-ink-700 leading-relaxed">
                Thank you, <strong>{state.name}</strong>. The clinic will confirm by phone or WhatsApp at <strong>{state.phone}</strong> within one working day.
              </p>
              <div className="mt-6 bg-surface-50 border border-ink-200 rounded-md p-5 text-left">
                <h4 className="text-[14px] font-semibold text-ink-900">What to bring</h4>
                <ul className="mt-2 space-y-1.5 text-[14px] text-ink-700 list-disc pl-5">
                  <li>Recent blood-test reports (HbA1c, TSH, lipid panel)</li>
                  <li>Current medications and dosages</li>
                  <li>CGM data export, if you use a sensor</li>
                  <li>Previous specialist consultation notes</li>
                </ul>
              </div>
              <div className="mt-5 text-[13px] text-ink-500">
                For urgent queries, call <a className="text-brand font-semibold underline" href={`tel:${profile.phones.primaryTel}`}>{profile.phones.primary}</a>.
              </div>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8">
            <form onSubmit={onSubmit} noValidate className="lg:col-span-7 card p-6 space-y-5">
              <Field label="Full name" id="name" required error={errors.name}>
                <input
                  id="name" type="text" autoComplete="name"
                  value={state.name} onChange={(e) => set("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputCls(!!errors.name)}
                />
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Phone (with country code)" id="phone" required error={errors.phone}>
                  <input
                    id="phone" type="tel" autoComplete="tel" inputMode="tel"
                    placeholder="+91 70225 84111"
                    value={state.phone} onChange={(e) => set("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={inputCls(!!errors.phone)}
                  />
                </Field>
                <Field label="Email (optional)" id="email" error={errors.email}>
                  <input
                    id="email" type="email" autoComplete="email" inputMode="email"
                    value={state.email} onChange={(e) => set("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputCls(!!errors.email)}
                  />
                </Field>
              </div>

              <Field label="Reason for visit" id="reason" required error={errors.reason}>
                <select
                  id="reason"
                  value={state.reason} onChange={(e) => set("reason", e.target.value)}
                  aria-invalid={!!errors.reason}
                  aria-describedby={errors.reason ? "reason-error" : undefined}
                  className={inputCls(!!errors.reason)}
                >
                  <option value="">Select a reason…</option>
                  <option>Diabetes management</option>
                  <option>Obesity / GLP-1 weight loss</option>
                  <option>Thyroid disorder</option>
                  <option>PCOS / hormonal</option>
                  <option>Other</option>
                </select>
              </Field>

              <fieldset>
                <legend className="block text-[13px] font-semibold text-ink-900 mb-2">
                  Preferred location <span className="text-danger" aria-hidden>*</span>
                </legend>
                <div className="flex flex-col sm:flex-row gap-2">
                  {["AiHealth Clinic (RMV)", "Manipal Hebbal", "Online (AiHealth.clinic)"].map((opt) => (
                    <label
                      key={opt}
                      className={`flex-1 cursor-pointer border-2 rounded-md p-3 text-[14px] transition-colors ${
                        state.location === opt ? "border-brand bg-brand-soft/30" : "border-ink-200 hover:border-brand"
                      }`}
                    >
                      <input
                        type="radio" name="location" value={opt}
                        checked={state.location === opt}
                        onChange={(e) => set("location", e.target.value)}
                        className="sr-only"
                      />
                      <span className="font-semibold text-ink-900">{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field label="Preferred date & time" id="preferred" required error={errors.preferred}>
                <input
                  id="preferred" type="datetime-local" min={minDate} max={maxDate}
                  value={state.preferred} onChange={(e) => set("preferred", e.target.value)}
                  aria-invalid={!!errors.preferred}
                  aria-describedby={errors.preferred ? "preferred-error" : "preferred-hint"}
                  className={inputCls(!!errors.preferred)}
                />
                {!errors.preferred && (
                  <p id="preferred-hint" className="mt-1.5 text-[13px] text-ink-500">
                    Slots available within the next 14 days. Final time confirmed by the clinic.
                  </p>
                )}
              </Field>

              <Field label="Notes (optional)" id="notes">
                <textarea
                  id="notes" rows={3} maxLength={300}
                  value={state.notes} onChange={(e) => set("notes", e.target.value)}
                  placeholder="Symptoms, current medications, recent reports — anything that helps the doctor prepare."
                  className={inputCls(false)}
                />
                <div className="text-right text-[12px] text-ink-500 mt-1" aria-live="polite">
                  {state.notes.length}/300
                </div>
              </Field>

              <label className="flex items-start gap-3 text-[14px] text-ink-700 cursor-pointer">
                <input
                  type="checkbox" checked={state.consent}
                  onChange={(e) => set("consent", e.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                  className="mt-0.5 w-4 h-4 accent-brand"
                />
                <span>I consent to be contacted about my appointment by phone or WhatsApp.</span>
              </label>
              {errors.consent && (
                <p id="consent-error" role="alert" className="text-[13px] text-danger -mt-3">
                  {errors.consent}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="btn-primary btn-md w-full sm:w-auto"
              >
                {submitting ? "Sending…" : "Send request"}
              </button>
            </form>

            <aside className="lg:col-span-5 space-y-4">
              {profile.locations.map((loc) => (
                <div key={loc.name} className="card p-5">
                  <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-brand">
                    <MapPin size={14} /> {loc.name}
                  </div>
                  <p className="mt-2 text-[14px] text-ink-700 leading-relaxed">{loc.address}</p>
                  <div className="mt-3 text-[14px] flex items-start gap-2 text-ink-700">
                    <Clock size={14} className="text-brand mt-1 shrink-0" />
                    <div>{loc.hours.map((h) => <div key={h}>{h}</div>)}</div>
                  </div>
                  <div className="mt-3 text-[14px] text-ink-500">
                    Fee: <span className="text-ink-900 font-semibold">{loc.fee}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {loc.phones.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold border-2 border-brand text-brand px-3 py-1.5 rounded-md hover:bg-brand-soft/40"
                      >
                        <Phone size={12} /> {p}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

function inputCls(hasErr: boolean) {
  return `w-full px-4 py-3 border-2 rounded-md text-[15px] bg-white transition-colors ${
    hasErr ? "border-danger focus:border-danger" : "border-ink-200 focus:border-brand"
  } focus:outline-none focus:shadow-focus`;
}

function Field({
  label, id, required, error, children,
}: {
  label: string; id: string; required?: boolean; error?: string; children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-semibold text-ink-900 mb-1.5">
        {label}{required && <span className="text-danger ml-0.5" aria-hidden>*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
