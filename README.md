# NetNebula Hub Ltd

Frontend-only multi-page website using HTML5, CSS3, Bootstrap 5, Bootstrap Icons and vanilla JavaScript. No backend, Django, database, Supabase or MongoDB is required.

## Pages

- index.html — homepage
- about.html — company overview, mission, vision and values
- services.html — six service divisions and detailed capabilities
- solutions.html — separate business/institutional and personal journeys
- products.html — product category catalogue (no invented stock or prices)
- insights.html — sample insight cards with client-side search and filters
- contact.html — business enquiry, technical support and general contact form

## Run

Open index.html in a browser, or run `python -m http.server 8000` in this folder and visit <http://localhost:8000>.

## Contact form limitation

The form validates in the browser. It does not store or transmit submissions. To enable an email-app handoff, replace `REPLACE_WITH_OFFICIAL_EMAIL` in `assets/js/main.js` with the official business email. The visitor must then review and send the prepared email. For reliable online delivery or storage, a backend or trusted form provider is required.

## Hosting

This static site can be deployed to GitHub Pages, Render Static Sites, Netlify or any static web host. Bootstrap, Bootstrap Icons and Google Fonts are loaded from CDNs.
