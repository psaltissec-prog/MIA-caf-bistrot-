# AGENTS

## Project

MIA café bistrot presentation and menu repository.

## Source of truth

1. Use only verified facts and owner-corrected assets already in the repository or explicitly supplied by the owner.
2. The active menu source is `data/menu-catalog.json`, derived from `MIA Menu - corrected.docx`.
3. Do not invent menu items, prices, opening hours, reviews, offers, social URLs, product claims or photographs.
4. Keep the first release presentation-only: no Love Club, Orders, checkout, payments, delivery, customer registration or active backend.

## Working rules

- Preserve existing work and use the dedicated development branch.
- Make small, reviewable commits.
- Update PROJECT_STATUS.md, TASKS.md, CHANGELOG.md and QA_REPORT.md with the actual state.
- Run `npm run build` and `npm test` before committing.
- Do not change the domain or deploy to production without explicit owner approval.
- Never commit credentials or secrets.
