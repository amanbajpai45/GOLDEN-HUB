import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendPasswordResetEmail, sendEmailVerification, updateProfile,
  onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  getRedirectResult, setPersistence, browserLocalPersistence,
  browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const $ = (id) => document.getElementById(id);
const form = $("authForm");
const message = $("message");
let auth = null;
let mode = "login";
let busy = false;

function showMessage(text, error = false) {
  message.textContent = text;
  message.className = `auth-message show${error ? " error" : ""}`;
}
function explainError(error) {
  const messages = {
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/user-not-found": "No account found. Choose Create account first.",
    "auth/wrong-password": "Incorrect email or password.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/email-already-in-use": "This email is already registered. Please log in.",
    "auth/weak-password": "Password must contain at least 6 characters.",
    "auth/too-many-requests": "Too many attempts. Please wait and try again.",
    "auth/network-request-failed": "Network error. Check your internet connection.",
    "auth/operation-not-allowed": "Enable Email/Password in Firebase Authentication → Sign-in method.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/popup-blocked": "Popup blocked. Allow popups and try Google sign-in again.",
    "auth/unauthorized-domain": "Add this website host in Firebase Authentication → Settings → Authorized domains.",
    "auth/invalid-api-key": "Firebase API key is invalid. Check firebase-config.js.",
    "auth/account-exists-with-different-credential": "This email already uses another sign-in method. Log in with that method."
  };
  return messages[error.code] || `${error.code || "Error"}: ${error.message || "Please try again."}`;
}
function setBusy(value) {
  busy = value;
  ["submitButton", "googleButton", "forgotButton", "loginTab", "signupTab"].forEach(id => {
    const el = $(id);
    if (el) el.disabled = value;
  });
  $("submitButton").textContent = value ? "Please wait…" :
    (mode === "signup" ? "Create account →" : "Login securely →");
}
function updateStrength() {
  const password = $("password").value;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  $("strengthFill").style.width = `${score * 25}%`;
  $("strengthText").textContent = !password ? "Use 8+ characters for a stronger password" :
    score <= 1 ? "Password strength: weak" :
    score === 2 ? "Password strength: fair" :
    score === 3 ? "Password strength: good" : "Password strength: strong";
}
function setMode(nextMode) {
  mode = nextMode;
  const signup = mode === "signup";
  $("loginTab").classList.toggle("active", !signup);
  $("signupTab").classList.toggle("active", signup);
  $("nameField").hidden = !signup;
  $("confirmField").hidden = !signup;
  $("termsRow").hidden = !signup;
  $("rememberRow").hidden = signup;
  $("heading").textContent = signup ? "Create your account" : "Welcome back";
  $("subheading").textContent = signup
    ? "Create your secure Golden Hub account."
    : "Sign in to continue to your Golden Hub account.";
  $("forgotButton").hidden = signup;
  $("displayName").required = signup;
  $("confirmPassword").required = signup;
  $("terms").required = signup;
  $("password").autocomplete = signup ? "new-password" : "current-password";
  $("submitButton").textContent = signup ? "Create account →" : "Login securely →";
  message.className = "auth-message";
  updateStrength();
}
$("loginTab").addEventListener("click", () => setMode("login"));
$("signupTab").addEventListener("click", () => setMode("signup"));
$("password").addEventListener("input", updateStrength);
$("togglePassword").addEventListener("click", () => {
  const nextType = $("password").type === "password" ? "text" : "password";
  $("password").type = nextType;
  $("confirmPassword").type = nextType;
  $("togglePassword").textContent = nextType === "password" ? "Show" : "Hide";
});
$("forgotButton").addEventListener("click", async () => {
  const email = $("email").value.trim();
  if (!email) return showMessage("Enter your email address first.", true);
  try {
    await sendPasswordResetEmail(auth, email);
    showMessage("Password reset email sent. Check your inbox and spam folder.");
  } catch (error) { showMessage(explainError(error), true); }
});
$("googleButton").addEventListener("click", async () => {
  if (!auth) return showMessage("Firebase did not connect. Check firebase-config.js.", true);
  try {
    setBusy(true);
    await setPersistence(auth, browserLocalPersistence);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await signInWithPopup(auth, provider);
    window.location.assign("./dashboard.html");
  } catch (error) {
    if (error.code === "auth/popup-blocked") {
      try { await signInWithRedirect(auth, new GoogleAuthProvider()); }
      catch (redirectError) { showMessage(explainError(redirectError), true); setBusy(false); }
    } else {
      showMessage(explainError(error), true);
      setBusy(false);
    }
  }
});
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy) return;
  if (!auth) return showMessage("Firebase is not connected. Check config and use localhost or HTTPS.", true);

  const email = $("email").value.trim();
  const password = $("password").value;
  const name = $("displayName").value.trim();

  if (mode === "signup") {
    if (!name) return showMessage("Please enter your name.", true);
    if (password !== $("confirmPassword").value) return showMessage("Passwords do not match.", true);
    if (!$("terms").checked) return showMessage("Please accept the terms to create an account.", true);
  }

  try {
    setBusy(true);
    const persistence = mode === "signup" || $("rememberMe").checked
      ? browserLocalPersistence : browserSessionPersistence;
    await setPersistence(auth, persistence);

    if (mode === "signup") {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName: name });
      try { await sendEmailVerification(credential.user); }
      catch (mailError) { console.warn("Verification email could not be sent:", mailError); }
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
    window.location.assign("./dashboard.html");
  } catch (error) {
    showMessage(explainError(error), true);
    setBusy(false);
  }
});

try {
  if (!firebaseConfig || !firebaseConfig.apiKey || !firebaseConfig.authDomain || !firebaseConfig.projectId) {
    throw new Error("Firebase config is incomplete.");
  }
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  $("connectionStatus").textContent = "Firebase connected";
  $("connectionStatus").classList.add("connected");

  getRedirectResult(auth).then(result => {
    if (result && result.user) window.location.assign("./dashboard.html");
  }).catch(error => showMessage(explainError(error), true));

  onAuthStateChanged(auth, user => {
    if (user) {
      $("signedInHint").hidden = false;
      $("signedInHint").textContent = `Signed in as ${user.email || "your account"}. Open Dashboard to continue.`;
    }
  });
} catch (error) {
  $("connectionStatus").textContent = "Firebase not connected";
  showMessage(`Firebase setup error: ${error.message}`, true);
}
