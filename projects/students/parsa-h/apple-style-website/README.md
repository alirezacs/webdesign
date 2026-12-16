# Apple-inspired storefront practice project

A responsive HTML/CSS/JavaScript storefront with a small local JSON file database. This is an independent learning project, not an official Apple website.

## Requirements
- Node.js (LTS recommended)
- VS Code (optional, but recommended)

## Run it
1. Open this folder in VS Code.
2. Open Terminal → New Terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the Vite address shown in the terminal (normally http://127.0.0.1:5173).

The website and the local ads API are started together. The API runs at http://127.0.0.1:3001/ads.

## How the JSON ads work
- The offers shown on the page are loaded only from `db.json`.
- Adding an offer with the form saves it into `db.json`.
- If you remove an offer object from the `ads` array and refresh, that offer disappears.
- If you delete `db.json` entirely, the API treats it as an empty database. The page shows no offers. The file is recreated the next time you publish a new offer.
- Keep the `db.json` file in the project root (same folder as `server.js`).

## Useful commands
- `npm run dev` — start the website and API
- `npm run build` — build the front end for production

This simple JSON-file server is for local learning and demos, not a production database or public hosting.
