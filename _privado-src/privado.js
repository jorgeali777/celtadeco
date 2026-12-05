/* Acceso a la zona privada de Celta Deco (correo de Celta Deco + contraseña propia, con Firebase Authentication).
   Los datos de Horas y Planos NO están aquí: siguen en la cuenta de Claude de Jorge, y la zona privada solo abre esas herramientas.
   Sin configuración de Firebase funciona en «modo prueba»: el acceso se guarda solo en este navegador. */
import { initializeApp } from "firebase/app";
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut, setPersistence, browserLocalPersistence
} from "firebase/auth";

const CFG = window.CELTA_PRIVADO || {};
const DOMAIN = String(CFG.allowedDomain || "").toLowerCase().replace(/^@/, "");
const FB = CFG.firebase && CFG.firebase.apiKey ? CFG.firebase : null;
const MODE = FB ? "firebase" : "prueba";

/* ---------------- utilidades ---------------- */
const emailOk = e => { e = String(e || "").trim().toLowerCase(); return !!DOMAIN && e.endsWith("@" + DOMAIN) && e.indexOf("@") === e.length - DOMAIN.length - 1; };
const errMsg = c => ({
  "auth/invalid-credential": "Correo o contraseña incorrectos.",
  "auth/wrong-password": "Correo o contraseña incorrectos.",
  "auth/user-not-found": "Correo o contraseña incorrectos.",
  "auth/invalid-email": "Ese correo no es válido.",
  "auth/email-already-in-use": "Ese correo ya está registrado. Entra con tu contraseña.",
  "auth/weak-password": "La contraseña es demasiado corta (mínimo 10 caracteres).",
  "auth/too-many-requests": "Demasiados intentos. Espera unos minutos.",
  "auth/network-request-failed": "Sin conexión. Revisa internet.",
  "auth/operation-not-allowed": "El registro está cerrado. Entra con tu cuenta.",
  "auth/admin-restricted-operation": "El registro está cerrado. Entra con tu cuenta.",
  "no-permitido": "Este acceso es solo para la cuenta de Celta Deco.",
  "no-verificado": "Confirma tu correo: te hemos enviado un enlace.",
  "corta": "La contraseña debe tener al menos 10 caracteres.",
}[c] || "No se ha podido completar. Vuelve a intentarlo.");

/* ---------------- modo Firebase ---------------- */
let app, auth;
if (FB) {
  app = initializeApp(FB);
  auth = getAuth(app);
  setPersistence(auth, browserLocalPersistence).catch(() => {});
}

/* ---------------- modo prueba (solo este navegador) ---------------- */
const LK = { users: "cdp.users", session: "cdp.session" };
const lget = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const lset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
async function hash(pw, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 150000, hash: "SHA-256" }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, "0")).join("");
}

/* ---------------- sesión ---------------- */
let current;               // undefined = aún no se sabe; null = sin sesión; {uid,email,verified}
const waiters = [];
function setUser(u) { current = u; waiters.splice(0).forEach(f => f(u)); document.dispatchEvent(new CustomEvent("celta:auth", { detail: u })); }
const ready = () => current !== undefined ? Promise.resolve(current) : new Promise(r => waiters.push(r));

if (FB) {
  onAuthStateChanged(auth, u => setUser(u ? { uid: u.uid, email: u.email, verified: u.emailVerified } : null));
} else {
  const s = lget(LK.session, null);
  setUser(s && lget(LK.users, {})[s.email] ? { uid: lget(LK.users, {})[s.email].uid, email: s.email, verified: true } : null);
}
const usable = u => !!(u && u.verified && emailOk(u.email));

const CeltaAuth = {
  mode: MODE,
  domain: DOMAIN,
  ready,
  get user() { return current; },
  usable,
  message: errMsg,
  async signIn(email, pw) {
    email = String(email).trim().toLowerCase();
    if (!emailOk(email)) throw { code: "no-permitido" };
    if (FB) {
      const c = await signInWithEmailAndPassword(auth, email, pw);
      if (!c.user.emailVerified) { await sendEmailVerification(c.user).catch(() => {}); throw { code: "no-verificado" }; }
      return;
    }
    const u = lget(LK.users, {})[email];
    if (!u || u.hash !== await hash(pw, u.salt)) throw { code: "auth/invalid-credential" };
    lset(LK.session, { email }); setUser({ uid: u.uid, email, verified: true });
  },
  async register(email, pw) {
    email = String(email).trim().toLowerCase();
    if (!emailOk(email)) throw { code: "no-permitido" };
    if (String(pw).length < 10) throw { code: "corta" };
    if (FB) {
      const c = await createUserWithEmailAndPassword(auth, email, pw);
      await sendEmailVerification(c.user).catch(() => {});
      return { verify: true };
    }
    const users = lget(LK.users, {});
    if (users[email]) throw { code: "auth/email-already-in-use" };
    const salt = crypto.getRandomValues(new Uint32Array(4)).join("-");
    users[email] = { uid: "local-" + salt.replace(/-/g, "").slice(0, 16), salt, hash: await hash(pw, salt) };
    lset(LK.users, users); lset(LK.session, { email }); setUser({ uid: users[email].uid, email, verified: true });
    return { verify: false };
  },
  async resend() { if (FB && auth.currentUser) await sendEmailVerification(auth.currentUser); },
  async refresh() { if (FB && auth.currentUser) { await auth.currentUser.reload(); const u = auth.currentUser; setUser({ uid: u.uid, email: u.email, verified: u.emailVerified }); } },
  async reset(email) {
    email = String(email).trim().toLowerCase();
    if (!emailOk(email)) throw { code: "no-permitido" };
    if (FB) return sendPasswordResetEmail(auth, email);
    throw { code: "prueba-reset" };
  },
  async signOut() { if (FB) await signOut(auth); else { localStorage.removeItem(LK.session); setUser(null); } },
};
window.CeltaAuth = CeltaAuth;
