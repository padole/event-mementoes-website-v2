# Events Mementoes website, version 2

Phone-first alternative to `../event-mementoes-website`. React 19 + Vite.

    npm install
    npm run dev      # local preview
    npm run build    # production files in dist/

- `src/data.js`: phone number, photos, hire items and the £300 offer (switches off after `offer.ends`)
- `compare.html`: development only. Shows both versions side by side; needs version 1 running on port 5180.
- Enquiries open a pre-filled WhatsApp message. There is no backend and nothing is stored.

Live site: https://padole.github.io/event-mementoes-website-v2/ (published automatically on every push to `main`)
