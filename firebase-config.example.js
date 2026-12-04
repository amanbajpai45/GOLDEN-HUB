/*
  OPTIONAL FIREBASE SETUP
  1. Create a Firebase project at https://console.firebase.google.com/
  2. Register a Web App and copy its configuration.
  3. Rename this file to firebase-config.js and fill in your own values.
  4. Add Firebase SDK modules and implement Authentication/Firestore before
     using real accounts or storing private user data.

  This starter project intentionally uses browser localStorage for its demo
  profile and notes. Do not treat that demo as secure authentication.
*/
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
