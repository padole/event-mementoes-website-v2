import Icon from "./Icons.jsx";
import { business, moreOccasions, occasions, whatsappLink } from "./data.js";

const contacts = [
  { icon: "phone", label: "Call us", value: business.phoneDisplay, href: `tel:${business.phoneLink}` },
  { icon: "chat", label: "WhatsApp", value: "Send a message", href: whatsappLink("Hello Events Mementoes, I'd like to ask about an event."), external: true },
  { icon: "camera", label: "Instagram", value: business.instagramHandle, href: business.instagram, external: true },
];
const explore = [["#occasions", "Occasions"], ["#hire", "Hire items"], ["#offer", "Package for 20"], ["#book", "Book your event"]];

export default function Footer({ onChoose }) {
  return (
    <footer>
      {/* The logo's own shapes, enlarged */}
      <svg className="footer-art" viewBox="0 0 64 56" aria-hidden="true">
        <path d="M2 17C22 2 52 14 45 54 41 30 26 14 2 17Z" fill="#a44be6" />
        <path d="M9 32C17 21 29 22 34 31 26 27 18 27 9 32Z" fill="#2cc3c9" />
        <path d="M7 45C15 30 37 30 43 55 34 42 21 38 7 45Z" fill="#ff8a3c" />
        <path d="M47 30C48 20 54 16 63 18 56 20 51 24 47 30Z" fill="#2ed3a8" />
        <circle cx="44" cy="9" r="7" fill="#ffc04d" />
      </svg>

      <div className="footer-lead">
        <h2>Creating beautiful memories, one event at a time</h2>
        <p>Décor, planning and party hire for every kind of celebration, with a love for doing it the Nigerian way.</p>
      </div>

      <ul className="footer-contact">
        {contacts.map((c) => (
          <li key={c.label}>
            <a href={c.href} {...(c.external && { target: "_blank", rel: "noreferrer" })}>
              <span className="disc"><Icon name={c.icon} /></span>
              <span><small>{c.label}</small>{c.value}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="footer-links">
        <div>
          <h3>Celebrations</h3>
          <ul>
            {[...occasions.map((o) => o.name), ...moreOccasions].map((name) => (
              <li key={name}><a href="#book" onClick={() => onChoose(name)}>{name}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>{explore.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          <h3>Where we work</h3>
          <p>Based in Sheffield, setting up in towns and cities across the UK.</p>
        </div>
      </div>

      <div className="footer-end">
        <p>© {new Date().getFullYear()} Events Mementoes</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
