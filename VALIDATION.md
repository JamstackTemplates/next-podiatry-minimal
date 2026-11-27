# Local verification

- `npm run check` passed with 31 tests, TypeScript checking and a Turbopack static export.
- Chromium rendered all six pages in light and dark at 1440px and 390px. The 390px hero showed
  the full three-line heading, enquiry button and two complete footprints in an 844px viewport.
  The 360px home page had no horizontal overflow.
- Browser checks covered keyboard focus, the mobile menu, the theme switch, reduced motion,
  practitioner and fee filters, checklist tailoring and no-JavaScript fallbacks. The print view
  showed every fee group and checklist item after filtering.
- The clinic clock refreshed across Tuesday closing with the browser in Australia/Perth. Unit tests
  covered London opening and closing boundaries, weekends and both 2027 BST transitions.
- Both `/clinic` project-path exports passed canonical, sitemap, social-image and repeated
  Contact navigation checks. The configured export attempted one bootstrap per visit and showed
  the email fallback when the request was blocked. The unconfigured export used the email
  fallback and made no bootstrap request.
- Isolated rebuilds without `jamstacks/` verified £50 for general podiatry, Morag's updated
  availability, and the removal of paused appointments from Home, fees, practitioner links and
  checklist tailoring. The workspace retains the plan's sample values.
- The light and dark gallery captures passed `node --test jamstacks/config.test.mjs`. The social
  image is 1200 × 630.

Deployment and live enquiry delivery were outside these local checks.
