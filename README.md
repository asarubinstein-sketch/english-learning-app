# English cards

A family app for learning first English words, with Hebrew. The site is in `site/` and is published to GitHub Pages on every push to `main`.

- Progress is shared between devices through Firebase (Firestore). Put the project's web config in `site/config.js`, and paste `firestore.rules` into Firestore > Rules.
- A device joins the family by opening the private link once: `<site address>#join=<family code>`. The code is never stored in this repository; the rules hold only its hash.
- Without the link, the app still works but keeps progress on that device only.
- After changing `src/cloud.js`: `npm install`, then `npm run build`.
