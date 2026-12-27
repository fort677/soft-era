# Soft Era

A private little app for soft days: a cycle flower, a diary, movement, meals, games and bossy hourly orders. It is one web page that installs on a phone like an app.

It gives general information, not medical advice.

## Turn on the website

**Settings → Pages → Deploy from a branch → main, / (root) → Save.** The link appears there after a minute or two.

## Turn on Google login

1. At console.firebase.google.com, create a new project. Keep it separate from any project other people's accounts can read.
2. **Authentication → Get started → Sign-in method:** enable **Google**. For a backup way in, also enable **Email/Password** and set `SOFTERA_EMAIL = true` in `config.js`.
3. **Authentication → Settings → Authorized domains:** add `YOUR-USERNAME.github.io`.
4. **Firestore Database → Create database → production mode.** On the **Rules** tab, paste all of `firestore.rules` and publish.
5. **Project settings → Your apps → Web (`</>`):** register an app and copy the `firebaseConfig` values.
6. In `config.js`, put those values in `SOFTERA_FIREBASE`.

The `apiKey` is not a password. The rules are what keep each person's entries to themselves. The project's owner can still see the database in the Firebase console.

## Hourly alerts on iPhone

In the app, open **Me → Add the orders calendar**. If nothing pops up, turn off **Remove Alarms** in that calendar's settings.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole app |
| `config.js` | Firebase settings |
| `firestore.rules` | Database lock |
| `orders.ics` | The hourly orders calendar |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Install and offline use |
