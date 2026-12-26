import { useEffect, useRef, useState } from "react";
import { business, moreOccasions, occasions, whatsappLink } from "./data.js";

const choices = [...occasions.map((o) => o.name), ...moreOccasions, "Hire only"];
const today = () => new Date().toLocaleDateString("en-CA");
const niceDate = (d) => new Date(`${d}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Book({ occasion, setOccasion, step, setStep, basket, setQty }) {
  const [form, setForm] = useState({ date: "", guests: "", place: "", name: "", notes: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");
  const heading = useRef(null);
  const moved = useRef(false);
  const field = (name) => ({ name, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });
  const items = Object.entries(basket);

  // Move focus to the new question so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
    moved.current = false;
  }, [step]);
  const to = (n) => { moved.current = true; setStep(n); };

  function submit(e) {
    e.preventDefault();
    if (step === 2) return to(3);
    if (!form.name.trim()) {
      setError("Please add your name.");
      e.currentTarget.elements.name.focus();
      return;
    }
    setError("");
    const url = whatsappLink([
      `Hello Events Mementoes, I'm ${form.name.trim()}.`,
      `Occasion: ${occasion}`,
      form.date && `Date: ${niceDate(form.date)}`,
      form.guests && `Guests: ${form.guests}`,
      form.place.trim() && `Town or venue: ${form.place.trim()}`,
      items.length > 0 && `To hire: ${items.map(([i, q]) => `${q} x ${i}`).join(", ")}`,
      form.notes.trim() && `Details: ${form.notes.trim()}`,
    ].filter(Boolean).join("\n"));
    setSent(url);
    window.open(url, "_blank", "noopener");
  }

  return (
    <section className="book pad" id="book">
      <div className="book-intro">
        <h2>Book your event</h2>
        <p>Three quick questions, then your message opens in WhatsApp for you to send.</p>
        <p className="call">Rather talk? <a href={`tel:${business.phoneLink}`}>{business.phoneDisplay}</a></p>
      </div>
      <form className="card" onSubmit={submit} noValidate>
        <div className="progress">
          <span style={{ width: `${(step / 3) * 100}%` }} />
        </div>
        <p className="count">Question {step} of 3</p>

        {step === 1 && (
          <>
            <h3 ref={heading} tabIndex={-1}>What are you planning?</h3>
            <div className="choices">
              {choices.map((c) => (
                <button key={c} type="button" aria-pressed={c === occasion} onClick={() => { setOccasion(c); to(2); }}>{c}</button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h3 ref={heading} tabIndex={-1}>When and where?</h3>
            <label>Date<input type="date" min={today()} {...field("date")} /></label>
            <label>Number of guests<input type="number" min="1" inputMode="numeric" {...field("guests")} /></label>
            <label>Town or venue<input {...field("place")} /></label>
            <p className="hint">Not sure yet? Leave it blank.</p>
          </>
        )}

        {step === 3 && (
          <>
            <h3 ref={heading} tabIndex={-1}>Last one. Who's asking?</h3>
            <label>
              Your name
              <input autoComplete="name" aria-invalid={!!error} aria-describedby="name-error" {...field("name")} />
              <span className="error" id="name-error" role="alert">{error}</span>
            </label>
            {items.length > 0 && (
              <div className="chosen">
                <strong>Items to hire</strong>
                <ul>
                  {items.map(([i, q]) => (
                    <li key={i}>{q} x {i}<button type="button" aria-label={`Remove ${i}`} onClick={() => setQty(i, 0)}>Remove</button></li>
                  ))}
                </ul>
              </div>
            )}
            <label>Colours, theme, anything else<textarea rows="3" {...field("notes")} /></label>
          </>
        )}

        {step > 1 && (
          <div className="form-nav">
            <button type="button" className="btn ghost" onClick={() => to(step - 1)}>Back</button>
            <button type="submit" className="btn">{step === 2 ? "Next" : "Open WhatsApp"}</button>
          </div>
        )}
        <p aria-live="polite" className="hint">
          {sent && step === 3 && <>WhatsApp didn't open? <a href={sent} target="_blank" rel="noreferrer">Open your message</a></>}
        </p>
      </form>
    </section>
  );
}
