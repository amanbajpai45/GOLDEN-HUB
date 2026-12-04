GOLDEN HUB — FIREBASE LOGIN EDITION
===================================

FILES
- index.html: homepage and tools
- style.css / script.js: design and browser-side tools
- login.html: login and account creation page
- auth.js: Firebase Authentication (email/password, Google popup, reset, verification)
- dashboard.html: protected account dashboard and sign out
- firebase-config.js: your Golden Hub Web App configuration

LOGIN FEATURES
- Email/password login and account creation
- Google sign-in (requires Google provider to be enabled in Firebase)
- Forgot-password email
- Password visibility toggle and strength meter
- Confirm password on signup
- Keep me signed in option
- Email verification email and resend option in dashboard
- Clear Firebase connection and error messages

FIREBASE CONSOLE SETUP
1. Open https://console.firebase.google.com/ and select golden-hub-fc07b.
2. Authentication -> Get started -> Sign-in method.
3. Enable Email/Password and Save.
4. For Google login: enable Google provider and select a support email.
5. Authentication -> Settings -> Authorized domains: add localhost for local testing; add your real hosting domain when deployed.
6. Check Project settings -> General -> Your apps -> Golden Hub Web. The config in firebase-config.js must match that web app.

RUN THE WEBSITE
Do NOT open login.html by double-clicking (file://). Use a local server such as VS Code Live Server, or deploy to HTTPS hosting. Then open /login.html.

IMPORTANT
- Firebase client config is intended for browser apps; do not put service-account JSON or private secrets in this folder.
- Firebase Authentication protects sign-in, but it does not automatically secure Firestore data. Add Firestore Security Rules before storing private user data.
- Current notes, tasks and expenses remain browser-local unless a database sync feature is added.
- Google sign-in only works after enabling Google provider in Firebase.
- This project does not include an admin panel or cloud database sync yet.

GITHUB PAGES PAR LIVE KARNE KE STEPS
1. ZIP ko pehle Extract All karo. ZIP ke andar se login.html mat kholo.
2. Extracted folder ke andar ki files GitHub repository ke ROOT mein upload karo:
   index.html, login.html, dashboard.html, auth.js, firebase-config.js,
   style.css, script.js, assets folder.
3. GitHub repository -> Settings -> Pages -> Deploy from a branch.
4. Branch: main; Folder: /(root); Save. GitHub Pages URL milne par open karo.
5. Firebase Console -> Authentication -> Settings -> Authorized domains:
   apna exact GitHub Pages host add karo, jaise USERNAME.github.io.
6. Authentication -> Sign-in method mein Email/Password aur Google dono Enable karo.
   Google provider mein support email select karke Save karo.
7. Agar custom domain use karte ho to us host ko bhi Authorized domains mein add karo.

IMPORTANT:
- Firebase config file firebase-config.js root mein honi chahiye.
- Login/Signup ke liye HTTPS GitHub Pages URL use karo, file:// nahi.
- GitHub Pages deployment ke baad Google popup/redirect ke liye host Authorized domains mein zaroor add karo.
- Firebase Authentication setup ko live domain par test karo. ZIP se sirf code ki guarantee hai, live Firebase account ki nahi.
