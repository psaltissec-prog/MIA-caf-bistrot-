# QA Report

## Automated checks

- `npm run build`
- `npm test`
- GitHub Actions workflow: build and test on push and pull request

## Coverage

- Catalog 123 products / 215 price options
- Catalog fields and availability
- Required address, telephone, hours and canonical metadata
- JSON-LD presence
- Absence of unsupported first-release features
- Required SEO and asset files
- Live browser preview: homepage, 123 rendered menu items and 25 category filters
- Greek/English language switch interaction
- Desktop horizontal-overflow check after cache-busted rebuild

## Manual blockers

- Browser compatibility, screenshots and Lighthouse require a running preview and browser tooling.
- Product photography is not available and was not fabricated.
- Official social links are not available and were not invented.
- Production deployment was not attempted because credentials/domain activation are outside the authorized scope.
