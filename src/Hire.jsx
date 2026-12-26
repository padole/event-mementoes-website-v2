import { useState } from "react";
import { hire } from "./data.js";

export default function Hire({ basket, setQty }) {
  const [tab, setTab] = useState("Seating");
  const total = Object.keys(basket).length;
  return (
    <section className="hire pad" id="hire">
      <div className="hire-top">
        <h2>Hire the bits you need</h2>
        <p>Add what you're after and we'll reply with prices and availability.</p>
        <div className="tabs" role="group" aria-label="Type of item">
          {Object.keys(hire).map((t) => (
            <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
      </div>
      <div>
        <ul className="items">
          {hire[tab].map((item) => {
            const qty = basket[item] ?? 0;
            return (
              <li key={item}>
                <span>{item}</span>
                <div className="stepper">
                  {qty > 0 && (
                    <>
                      <button aria-label={`Fewer: ${item}`} onClick={() => setQty(item, qty - 1)}>−</button>
                      <input
                        aria-label={`How many: ${item}`}
                        inputMode="numeric"
                        value={qty}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => setQty(item, Math.min(999, Number(e.target.value.replace(/\D/g, "")) || 1))}
                      />
                    </>
                  )}
                  <button aria-label={qty ? `More: ${item}` : `Add ${item}`} className={qty ? "" : "add"} onClick={() => setQty(item, qty + 1)}>
                    {qty ? "+" : "Add"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="basket" aria-live="polite">
          {total > 0 && <a className="btn" href="#book">Ask about {total} {total === 1 ? "item" : "items"}</a>}
        </div>
      </div>
    </section>
  );
}
