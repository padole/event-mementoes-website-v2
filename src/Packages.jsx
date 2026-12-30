import { useRef, useState } from "react";
import { flyers, offer, offerIsLive, whatsappLink } from "./data.js";

export default function Packages() {
  const live = offerIsLive();
  const dialog = useRef(null);
  const [open, setOpen] = useState(flyers[0]);
  const enlarge = (flyer) => { setOpen(flyer); dialog.current.showModal(); };

  return (
    <section id="packages">
      <div className="flyers pad">
        <div className="flyers-head">
          <h2>Pick your party</h2>
          <p>Tap a flyer to see it larger.</p>
        </div>
        <div className="flyer-row">
          {flyers.map((f) => (
            <figure key={f.src} className={f.id} style={{ "--ratio": f.width / f.height }}>
              <button type="button" onClick={() => enlarge(f)} aria-label={`Enlarge flyer: ${f.alt}`}>
                <img src={f.src} alt="" width={f.width} height={f.height} loading="lazy" />
              </button>
              <a className="btn" target="_blank" rel="noreferrer" href={whatsappLink(f.message)}>{f.action}</a>
            </figure>
          ))}
        </div>
      </div>

      <dialog className="zoom" ref={dialog} aria-label="Flyer" onClick={(e) => e.target.tagName !== "IMG" && dialog.current.close()}>
        <button type="button" className="btn">Close</button>
        <div className="zoom-scroll"><img src={open.src} alt={open.alt} width={open.width} height={open.height} /></div>
      </dialog>

      <div className="offer pad">
        <div className="offer-head">
          <h2>Party for 20, all set up</h2>
          {live ? <p className="price">{offer.price}</p> : null}
          <p>{live ? "November to December offer. Limited availability." : "Message us for the current price."}</p>
        </div>
        <div>
          <ul>{offer.includes.map((i) => <li key={i}>{i}</li>)}</ul>
          <p>{offer.optional}</p>
          <a
            className="btn dark"
            target="_blank"
            rel="noreferrer"
            href={whatsappLink(live
              ? `Hello Events Mementoes, I'd like to book the ${offer.price} package for 20 guests.`
              : "Hello Events Mementoes, how much is the package for 20 guests?")}
          >
            {live ? "Book now" : "Ask for the price"}
          </a>
        </div>
      </div>
    </section>
  );
}
