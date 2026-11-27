# Raakpunt

Closest-answer quiz in the browser (English). Open `raakpunt/index.html`; no build step. Questions live in `data.js`.

- **Daily:** six questions a day, the same for everyone (picked by date). Streaks, stats, share text, countdown and an archive of earlier days.
- **Unlimited:** endless random questions with a running score, average and best run.
- **Estimate:** one throw only, your first guess is final. A dart flies into the board and the score counts up through the colour bands (Cold → Bullseye), up to 100.
- **Rare:** name one correct answer within 25 seconds. Rarer answers score more (Common 10, Known 30, Sharp 60, Rare 85, Bullseye 100).
- **Did you mean:** only when you press Enter. A typo close to a real answer asks "Did you mean …?"; an ambiguous number like `2,5` asks whether you meant 2.5 or 25.

Progress is stored in `localStorage`.
