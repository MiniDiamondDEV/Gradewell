# Locking down Gradewell's Firebase

## What can and cannot be hidden
The Firebase settings in `js/app.js` (`apiKey`, `projectId`, …) are **not passwords**. Every website that uses Firebase sends them to the browser, so anyone can see them with "View source". Hiding them is impossible on a static site and is not needed.

What protects your data is **who is allowed to read and write it**. That is set in the Firebase console, below. Until the rules are set, anyone who knows the address could read or change the whole database.

## 1. Database rules (most important)
Firebase console → **Realtime Database** → **Rules**. Replace everything with the contents of [`firebase/database.rules.json`](../firebase/database.rules.json) and press **Publish**.

These rules mean:
- Nobody can read or write anything by default.
- A signed-in teacher can only read and write **their own** gradebook at `Grade well/Users/<their uid>`, and only after confirming their email (Google accounts count as confirmed).
- One teacher can never see another teacher's classes or students.

Test it in the Rules tab with the **Rules Playground**: a read of `/Grade well/Users/someone-else` while signed in as you should be **denied**.

## 2. Restrict the API key
Google Cloud console → **APIs & Services → Credentials** → your **Browser key** → **Application restrictions: Websites**, and add:
- `https://minidiamonddev.github.io/*`
- `http://localhost/*` (only if you test locally)

Under **API restrictions**, allow only the Firebase APIs you use (Identity Toolkit, Token Service, Firebase Realtime Database / Firebase Installations).

## 3. Authorized domains
Firebase console → **Authentication → Settings → Authorized domains**. Keep only `minidiamonddev.github.io`, your `firebaseapp.com` domain, and `localhost` if needed. Remove anything else.

## 4. Optional extras
- **Authentication → Settings → User actions**: turn on email enumeration protection.
- **App Check** (reCAPTCHA v3) blocks requests that do not come from your site. It needs a site key added to the app; ask for it as a separate update.
- **Usage alerts**: Firebase console → Usage and billing → set a budget alert so unexpected traffic is noticed.

## What the app already does
- Students' and teachers' passwords are never stored in the code.
- All message and score text is escaped before it is shown, so typed HTML or scripts never run.
- The page refuses to be used as a plug-in or embedded object, and forms can only post back to Gradewell (see the `Content-Security-Policy` tag in `index.html`).
