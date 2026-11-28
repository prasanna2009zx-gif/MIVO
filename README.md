# Mivo (Web + Capacitor Android)  - Step 1: Login / Sign up / Forgot password

Created by Prasanna S.

## Firebase setup
1. console.firebase.google.com -> Add project "Mivo" (free Spark plan).
2. Add a **Web app** (</> icon). Copy the config values.
3. Build -> Authentication -> Get started -> enable **Email/Password**.
4. Build -> Firestore Database -> Create database.
5. Firestore -> Rules -> paste the contents of `firestore.rules` -> Publish.

## Run on your computer (optional)
    cp .env.example .env     # fill in the VITE_FIREBASE_* values
    npm install
    npm run dev

## Build the APK online (free, no PC needed)
1. Create a PRIVATE GitHub repo, upload all files of this project (branch: main).
2. Repo -> Settings -> Secrets and variables -> Actions -> New repository secret. Add all 6:
   VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID,
   VITE_FIREBASE_STORAGE_BUCKET, VITE_FIREBASE_MESSAGING_SENDER_ID, VITE_FIREBASE_APP_ID
3. Repo -> Actions -> "Build APK" -> Run workflow.
4. When finished: open the run -> Artifacts -> download "Mivo-debug-apk" -> extract -> install the .apk.

## Not included yet (next steps)
Google login, profile photo upload, feed, stories, reels, chat, notifications, settings.
