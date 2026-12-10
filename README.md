# My details – Roll number QR app (free: Vercel + Firebase)

## One-time setup for each user (own Firebase)
1. Go to console.firebase.google.com → Add project (free Spark plan).
2. Build → Firestore Database → Create database (production mode).
3. Build → Authentication → Get started → enable **Email/Password**.
   Authentication → Users → **Add user**: your owner email + password (6+ characters).
4. Firestore → Rules: paste `firestore.rules`, change `owner@example.com` to your owner
   email (lower case), then **Publish**.
5. Project settings (gear) → Your apps → add a **Web app** (</>) → copy the `firebaseConfig` block.

## Deploy once on Vercel (you, the app owner)
1. Create a GitHub repository and upload `index.html` and `vercel.json`.
2. vercel.com → sign in with GitHub → Add New Project → import the repository → Deploy.
   Choose a short, permanent project name BEFORE printing. Never rename or delete it:
   printed QR codes point to this address.
3. Give the web address to your users.

## Daily use
1. Open the address → paste the `firebaseConfig` once → log in with the owner email and password.
2. **Generate:** choose class, division, number range and size → Download (ZIP of separate PNGs).
3. **Search & edit:** type a roll number (e.g. N_A-001), add or remove fields, press Save.
4. **Backup:** Export/Import JSON regularly.
5. Anyone scanning a code sees the roll number and the saved fields, read-only.

Scanning works because only the Firebase project ID is inside the QR link; the scan page reads
that one record from the user's own Firestore. Do not store sensitive details in fields.
