"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole } from "lucide-react";
import Script from "next/script";
import { equipment, enquirySchema, phoneMaxLength, phonePattern } from "../lib/validation";
import { recordEvent } from "./Analytics";

const fieldErrors: Record<string, string> = {
  name: "Enter your full name.",
  company: "Enter your company name.",
  email: "Enter a valid business email address.",
  phone: "Enter a valid phone number with 10 to 15 digits.",
  zip: "Enter a 5-digit ZIP code or ZIP+4.",
  equipment: "Select an equipment type.",
  issue: "Describe the problem in at least 10 characters.",
  businessOnly: "Confirm this request is for business equipment.",
  consent: "Confirm that we may contact you about this request.",
};

const verificationError = "Verification could not load. Refresh the page to try again.";

export function EnquiryForm({
  heading,
  quoteLabel,
  available,
  siteKey,
}: {
  heading: string;
  quoteLabel: string;
  available: boolean;
  siteKey?: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState("");
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    if (!loaded || !siteKey || !widget.current) return;

    const turnstile = window.turnstile;
    if (!turnstile) {
      setVerificationStatus(verificationError);
      return;
    }

    try {
      const id = turnstile.render(widget.current, {
        sitekey: siteKey,
        "response-field": false,
        size: "flexible",
        callback: (value: string) => {
          setToken(value);
          setVerificationStatus("");
        },
        "expired-callback": () => {
          setToken("");
          setVerificationStatus("Verification expired. Please complete the check again.");
        },
        "error-callback": () => {
          setToken("");
          setVerificationStatus(verificationError);
        },
      });
      widgetId.current = id;

      return () => {
        widgetId.current = null;
        turnstile.remove(id);
      };
    } catch {
      setVerificationStatus(verificationError);
    }
  }, [loaded, siteKey]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !available || (siteKey && !token)) return;

    setStatus("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const attribution: Record<string, string> = {};
    const params = new URLSearchParams(location.search);

    for (const key of ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
      const value = params.get(key);
      if (value) attribution[key] = value.slice(0, key.startsWith("utm_") ? 150 : 250);
    }

    const parsed = enquirySchema.safeParse({
      ...Object.fromEntries(data),
      businessOnly: data.get("businessOnly") === "on",
      consent: data.get("consent") === "on",
      token: siteKey ? token : undefined,
      attribution,
    });

    if (!parsed.success) {
      const field = String(parsed.error.issues[0].path[0] ?? "");
      setStatus(fieldErrors[field] || "Please check your entries and try again.");
      const control = form.elements.namedItem(field);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    setBusy(true);
    let response: Response | undefined;

    try {
      response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
    } catch {
      // Use the same recovery path for network and server errors.
    }

    if (!response?.ok) {
      setStatus(response?.status === 503
        ? "Online service requests are temporarily unavailable."
        : "We could not submit your request. Please try again or contact the service team.");
      setToken("");
      setBusy(false);
      if (widgetId.current !== null) window.turnstile?.reset(widgetId.current);
      return;
    }

    try {
      recordEvent("generate_lead");
    } catch {
      // Analytics storage may be blocked by the browser.
    }
    router.push("/thank-you");
  }

  return (
    <form className="enquiry" method="post" action="/api/enquiry" onSubmit={submit}>
      <h3>{heading}</h3>
      {!available && <p data-enquiry-unavailable>Online service requests are currently unavailable.</p>}
      <fieldset className="enquiry-fields" disabled={!available}>
        <div className="form-grid">
          <label>Full name<input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Jane Smith" /></label>
          <label>Company name<input name="company" required minLength={2} maxLength={160} autoComplete="organization" placeholder="Your business" /></label>
          <label>Business email<input type="email" name="email" maxLength={254} required autoComplete="email" placeholder="jane@company.com" /></label>
          <label>
            Phone number
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+1 (307) 555-0100"
              required
              maxLength={phoneMaxLength}
              pattern={phonePattern}
              title="Use 10 to 15 digits with an optional leading + for the country code."
              value={phone}
              onChange={event => {
                const value = event.target.value;
                if (/^ *\+?[0-9(). -]*$/.test(value)) setPhone(value);
              }}
            />
          </label>
          <label>Service ZIP code<input name="zip" required pattern="[0-9]{5}(-[0-9]{4})?" inputMode="numeric" autoComplete="postal-code" placeholder="82801" /></label>
          <label>
            Equipment type
            <select name="equipment" required defaultValue="">
              <option value="" disabled>Select type</option>
              {equipment.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
        </div>
        <label>What is the problem?<textarea name="issue" required minLength={10} maxLength={1500} rows={3} placeholder="Include the make, model and any error code." /></label>
        <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <label className="check"><input type="checkbox" name="businessOnly" required /> This request is for business equipment.</label>
        <label className="check"><input type="checkbox" name="consent" required /> I agree to be contacted about this request and have read the <a href="/privacy-policy">privacy policy</a>.</label>
        {siteKey && (
          <>
            <Script
              src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
              onReady={() => setLoaded(true)}
              onError={() => setVerificationStatus(verificationError)}
            />
            <div ref={widget} />
          </>
        )}
        <noscript>Enable JavaScript to send your request.</noscript>
        <p role="status" className="form-status" hidden={!status && !verificationStatus}>
          {status || verificationStatus}
        </p>
        <button className="btn primary full" type="submit" disabled={busy || Boolean(siteKey && !token)}>
          <span>{busy ? "Submitting…" : quoteLabel}</span><ArrowRight size={19} aria-hidden="true" />
        </button>
        <small className="form-note"><LockKeyhole size={14} aria-hidden="true" />No payment required to request a quote.</small>
      </fieldset>
    </form>
  );
}
