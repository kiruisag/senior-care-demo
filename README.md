# Senior Care Website Prototype

A complete static frontend prototype for a premium senior-care business in Washington State.

## Technology

- HTML5
- Tailwind CSS 3
- Alpine.js 3
- Vanilla JavaScript
- Vite
- Lucide icons
- Google Fonts

## Run locally

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The deployable files are generated in `dist/`.

## Implemented pages

- Home
- About Us
- Our Services
- Adult Family Home
- Assisted Living
- Our Home
- Our Care Team
- Gallery
- FAQs
- Contact Us
- Request a Tour
- Privacy Policy
- Accessibility
- 404

## Interactive features

- Responsive mobile navigation
- Desktop dropdown navigation
- Sticky header
- FAQ accordions
- FAQ search
- Gallery category filters
- Accessible gallery lightbox with previous, next and Escape controls
- Homepage testimonial carousel
- Contact form validation
- Tour request validation
- Back-to-top control

## Prototype limitations

The contact and tour forms validate locally and demonstrate success messages; they do not send email, make bookings or store submissions. Testimonial and staff profiles are clearly marked as demonstration content. Facility images are sample photography. Replace placeholders such as `[CLIENT BUSINESS NAME]`, `[BUSINESS ADDRESS]`, `[BUSINESS PHONE]`, `[BUSINESS EMAIL]`, `[BUSINESS HOURS]`, `[CITY]`, and the sitemap domain before launch.

The privacy policy is sample copy for Client and legal review. The accessibility statement describes a target and does not claim independent certification.

## Assets

Demonstration photography is stored locally in `assets/images/`. Source photography is from Unsplash and should be replaced with properly licensed client-approved facility photography before production use.

## Migration readiness

The project uses predictable static HTML sections and a shared JavaScript/CSS entry point. Navigation, page names and form markup are structured so content can later be moved into Laravel Blade views and server-side endpoints without introducing a frontend framework.
