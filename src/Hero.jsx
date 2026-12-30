import { useEffect, useRef, useState } from "react";
import Icon from "./Icons.jsx";
import { slides } from "./data.js";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Phones: a full-screen story you swipe. Desktop: three tall panels, one open.
export default function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const touchX = useRef(null);
  const go = (i) => setActive((i + slides.length) % slides.length);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(active + 1), 5000);
    return () => clearTimeout(t);
  }, [playing, active]);

  function touchEnd(e) {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 45) go(active + (dx < 0 ? 1 : -1));
  }

  return (
    <section
      className="hero"
      id="top"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={touchEnd}
    >
      <div className="slides">
        {slides.map((s, i) => (
          <div key={s.src} className={`slide ${i === active ? "on" : ""}`} aria-hidden={i !== active} onClick={() => go(i)}>
            <img src={s.src} alt={s.alt} style={{ objectPosition: s.focus }} fetchPriority={i ? "auto" : "high"} />
          </div>
        ))}
      </div>
      <div className="hero-copy">
        <h1>Making every moment memorable</h1>
        <p>Event décor, planning and party hire. Based in Sheffield, setting up across the UK.</p>
        <div className="hero-actions">
          <a className="btn" href="#book">Book now</a>
          <a className="btn ghost" href="#hire">See hire items</a>
        </div>
        <div className="story-controls">
          {slides.map((s, i) => (
            <button key={s.src} className={i === active ? "on" : ""} aria-label={`Photo ${i + 1}: ${s.label}`} aria-current={i === active} onClick={() => go(i)}>
              <span><i key={`${active}${playing}`} className={playing ? "run" : ""} /></span>
            </button>
          ))}
          <button className="pause" aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying(!playing)}>
            <Icon name={playing ? "pause" : "play"} />
          </button>
        </div>
      </div>
    </section>
  );
}
