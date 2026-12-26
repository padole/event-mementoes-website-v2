import { useEffect, useState } from "react";
import Hero from "./Hero.jsx";
import Hire from "./Hire.jsx";
import Book from "./Book.jsx";
import Footer from "./Footer.jsx";
import Icon from "./Icons.jsx";
import { business, moreOccasions, occasions, offer, offerIsLive, whatsappLink } from "./data.js";

const tabs = [["occasions", "Occasions"], ["hire", "Hire"], ["offer", "Package"], ["book", "Book"]];

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Events Mementoes, back to top">
      <img src="favicon.svg" alt="" width="40" height="35" />
      <span>Events<br />Mementoes</span>
    </a>
  );
}

function useCurrentSection() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return current;
}

export default function App() {
  const [occasion, setOccasion] = useState("");
  const [step, setStep] = useState(1);
  const [basket, setBasket] = useState({});
  const current = useCurrentSection();
  const live = offerIsLive();

  const setQty = (item, qty) =>
    setBasket(({ [item]: _, ...rest }) => (qty > 0 ? { ...rest, [item]: qty } : rest));
  const choose = (name) => { setOccasion(name); setStep(2); };

  return (
    <>
      <a className="skip" href="#occasions">Skip to content</a>
      <header>
        <Logo />
        <a className="call-btn" href={`tel:${business.phoneLink}`}><Icon name="phone" /><span>{business.phoneDisplay}</span></a>
      </header>
      <nav aria-label="Main">
        {tabs.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}><Icon name={id} />{label}</a>
        ))}
      </nav>

      <main>
        <Hero />

        <section className="pad" id="occasions">
          <h2>What are you celebrating?</h2>
          <div className="tiles">
            {occasions.map((o) => (
              <a key={o.name} href="#book" onClick={() => choose(o.name)}>
                <img src={o.src} alt={o.alt} loading="lazy" />
                <strong>{o.name}</strong>
                <span>{o.text}</span>
              </a>
            ))}
          </div>
          <div className="more">
            {moreOccasions.map((m) => <a key={m} href="#book" onClick={() => choose(m)}>{m}</a>)}
          </div>
        </section>

        <section className="naija pad" id="naija">
          <h2>Bring the Nigerian party to your venue</h2>
          <p>Owambe, traditional wedding or naming ceremony: we bring the colour and grandeur, wherever you are in the UK.</p>
          <a href={business.instagram} target="_blank" rel="noreferrer">See our setups on Instagram</a>
        </section>

        <Hire basket={basket} setQty={setQty} />

        <section className="offer pad" id="offer">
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
        </section>

        <Book {...{ occasion, setOccasion, step, setStep, basket, setQty }} />
      </main>

      <Footer onChoose={choose} />
    </>
  );
}
