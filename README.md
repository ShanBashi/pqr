# PreschoolQR – roll number QR app (free: Vercel/Cloudflare + Firebase)

## Files to upload to GitHub (repository root)
index.html, vercel.json, manifest.json, sw.js, icon-192.png, icon-512.png, apple-touch-icon.png
(`_redirects` is only needed later on Cloudflare Pages. `firestore.rules` and
`firestore-licenses.rules` are pasted into Firebase, not GitHub.)

## 1. Firebase (once per school)
1. console.firebase.google.com -> Add project (free Spark plan).
2. Build -> Firestore Database -> Create database (production mode).
3. Build -> Authentication -> Get started -> Email/Password -> enable. Users tab -> Add user (owner email + password).
4. Firestore -> Rules: paste `firestore.rules`, replace BOTH `owner@example.com` with the owner email (lower case), Publish.
5. Project settings (gear) -> Your apps -> Web app (</>) -> copy the `firebaseConfig` block.

## 2. GitHub
New repository -> Add file -> Upload files -> upload the 7 files above -> Commit.

## 3. Vercel (testing)
vercel.com -> Sign up with GitHub -> Add New -> Project -> Import the repository -> Deploy.
Open the address Vercel gives you (https://yourproject.vercel.app).

## 4. First use
Open the address -> paste the firebaseConfig -> log in with the owner email and password.
Settings -> School profile -> fill in name, phone, Google Maps link, logo -> Save.

## 5. Add to home screen (Android, Chrome)
Open the address in Chrome -> menu (three dots) -> Install app (or Add to Home screen) -> Install.

## Before printing real QR codes
- Set `APP_URL` near the top of the script in index.html to your final domain, e.g. 'https://preschoolqr.com'.
- Set `LICENSE_PID` (your own Firebase project that holds licenses) and `VENDOR_CONTACT`.
- Codes made while testing on a vercel.app address will stop working when you move: do not print them.
- Take a backup (Backup tab -> Export JSON) regularly. It holds the secrets behind printed labels.

## Features (admin app)
- **Dashboard:** codes created, details entered and consent received per class and division; recently edited children.
- **Generate:** QR codes with a random secret per child (saved in Firebase; generating again gives the same code).
- **Search & edit:** pick class, division, number. Edit fields, tick parent consent (with date), reset a code (old label stops working), or delete a child's data (code stays).
- **Backup:** import/export the children list as Excel/CSV (first column Roll No, every other column becomes a field; see children-import-example.xlsx), plus a full JSON backup that includes the secrets and consent records.
- **Settings:** school profile (name, phone, address, Google Maps link, logo). The phone number powers the Call and WhatsApp buttons on the scan page.

## Scan page (what a stranger sees)
School logo and name, the roll number, the saved details, a "Call school" button, an "I found this child" WhatsApp button that sends the finder's location to the school (only if the finder allows it), and a Google Maps footer link.
