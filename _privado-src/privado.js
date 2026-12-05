/* Zona privada de Celta Deco.
   - Acceso con correo y contraseña (Firebase Authentication).
   - Datos en Firebase (Firestore), separados por usuario.
   - Ofrece a las apps (Horas y Planos) la misma interfaz que tenían dentro de Claude
     (window.claude.use('db' | 'user' | 'assets' | 'downloads')), así el código de las apps casi no cambia.
   - Sin configuración de Firebase funciona en «modo prueba»: todo se guarda solo en este navegador. */
import { initializeApp } from "firebase/app";
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut, setPersistence, browserLocalPersistence
} from "firebase/auth";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc as fdoc, collection as fcol, query as fquery, where as fwhere,
  getDoc, getDocs, setDoc, updateDoc, deleteDoc, addDoc, onSnapshot
} from "firebase/firestore";
import { getStorage, ref as sref, uploadBytes, getDownloadURL } from "firebase/storage";

const CFG = window.CELTA_PRIVADO || {};
const DOMAIN = String(CFG.allowedDomain || "").toLowerCase().replace(/^@/, "");
const FB = CFG.firebase && CFG.firebase.apiKey ? CFG.firebase : null;
const MODE = FB ? "firebase" : "prueba";

/* ---------------- utilidades ---------------- */
const clean = v => JSON.parse(JSON.stringify(v ?? null)); // quita undefined, como hacía Claude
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
let app, auth, fs, storage;
if (FB) {
  app = initializeApp(FB);
  auth = getAuth(app);
  setPersistence(auth, browserLocalPersistence).catch(() => {});
  try { fs = initializeFirestore(app, { ignoreUndefinedProperties: true, localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) }); }
  catch (e) { fs = initializeFirestore(app, { ignoreUndefinedProperties: true }); }
  if (FB.storageBucket && CFG.useStorage) storage = getStorage(app);
}

/* ---------------- modo prueba (solo este navegador) ---------------- */
const LK = { users: "cdp.users", session: "cdp.session", db: "cdp.db" };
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

/* ---------------- base de datos con la forma que usaban las apps ---------------- */
// Cada usuario tiene su espacio: u/{uid}/... ; «shared/...» es la carpeta pública de planos para clientes.
const fullPath = (uid, p) => { p = String(p).replace(/^\/+|\/+$/g, ""); return p.startsWith("shared/") || p === "shared" ? p : `u/${uid}/${p}`; };
const mkDocSnap = (id, data) => ({ id, exists: data != null, data: () => (data == null ? undefined : clean(data)), metadata: { fromCache: false } });
const mkQuerySnap = (list, fromCache = false) => ({ docs: list.map(([id, d]) => mkDocSnap(id, d)), size: list.length, empty: !list.length, metadata: { fromCache }, forEach(f) { this.docs.forEach(f); } });

function firebaseDB(uid) {
  const wrapDoc = p => {
    const r = fdoc(fs, fullPath(uid, p));
    return {
      id: r.id, path: p,
      get: () => getDoc(r).then(s => mkDocSnap(s.id, s.exists() ? s.data() : null)),
      set: (d, o) => setDoc(r, clean(d), o && o.merge ? { merge: true } : {}),
      update: d => updateDoc(r, clean(d)),
      delete: () => deleteDoc(r),
      onSnapshot: (cb, err) => onSnapshot(r, { includeMetadataChanges: true }, s => { const x = mkDocSnap(s.id, s.exists() ? s.data() : null); x.metadata.fromCache = s.metadata.fromCache; cb(x); }, err),
    };
  };
  const wrapQuery = (p, conds = []) => {
    const base = fcol(fs, fullPath(uid, p));
    const q = () => conds.length ? fquery(base, ...conds.map(c => fwhere(...c))) : base;
    const conv = s => { const x = mkQuerySnap(s.docs.map(d => [d.id, d.data()]), s.metadata.fromCache); return x; };
    return {
      path: p,
      where: (f, op, v) => wrapQuery(p, [...conds, [f, op, v]]),
      get: () => getDocs(q()).then(conv),
      onSnapshot: (cb, err) => onSnapshot(q(), { includeMetadataChanges: true }, s => cb(conv(s)), err),
      doc: id => wrapDoc(`${p}/${id}`),
      add: d => addDoc(base, clean(d)).then(r => wrapDoc(`${p}/${r.id}`)),
    };
  };
  return { doc: wrapDoc, collection: p => wrapQuery(p) };
}

const localListeners = new Set();
addEventListener("storage", e => { if (e.key === LK.db) localListeners.forEach(f => f()); });
function localDB(uid) {
  const listeners = localListeners;
  const all = () => lget(LK.db, {});
  const save = o => { lset(LK.db, o); listeners.forEach(f => f()); };
  const kids = (o, col) => Object.keys(o).filter(k => k.startsWith(col + "/") && !k.slice(col.length + 1).includes("/")).map(k => [k.slice(col.length + 1), o[k]]);
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const listen = (fn, cb) => { const f = () => { try { cb(fn()); } catch (e) {} }; listeners.add(f); setTimeout(f, 0); return () => listeners.delete(f); };
  const wrapDoc = p => {
    const k = fullPath(uid, p);
    return {
      id: k.split("/").pop(), path: p,
      get: async () => mkDocSnap(k.split("/").pop(), all()[k] ?? null),
      set: async (d, o) => { const a = all(); a[k] = o && o.merge ? { ...(a[k] || {}), ...clean(d) } : clean(d); save(a); },
      update: async d => { const a = all(); if (!a[k]) throw { code: "not-found" }; a[k] = { ...a[k], ...clean(d) }; save(a); },
      delete: async () => { const a = all(); delete a[k]; save(a); },
      onSnapshot: (cb) => listen(() => mkDocSnap(k.split("/").pop(), all()[k] ?? null), cb),
    };
  };
  const wrapQuery = (p, conds = []) => {
    const col = fullPath(uid, p);
    const run = () => mkQuerySnap(kids(all(), col).filter(([, d]) => conds.every(([f, op, v]) => op === "==" ? d?.[f] === v : true)));
    return {
      path: p,
      where: (f, op, v) => wrapQuery(p, [...conds, [f, op, v]]),
      get: async () => run(),
      onSnapshot: (cb) => listen(run, cb),
      doc: id => wrapDoc(`${p}/${id}`),
      add: async d => { const id = newId(); await wrapDoc(`${p}/${id}`).set(d); return wrapDoc(`${p}/${id}`); },
    };
  };
  return { doc: wrapDoc, collection: p => wrapQuery(p) };
}

function publicDB() {
  // Sin sesión solo se puede leer la carpeta «shared» (planos publicados para clientes).
  const only = p => { if (!String(p).startsWith("shared/")) throw { code: "permission-denied" }; return p; };
  const inner = FB ? firebaseDB("-") : localDB("-");
  return { doc: p => inner.doc(only(p)), collection: p => inner.collection(only(p)) };
}

/* ---------------- descargas ---------------- */
const downloads = {
  async save({ filename, data, mimeType }) {
    let blob = data instanceof Blob ? data : new Blob([data], { type: mimeType || guessType(filename) });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename || "archivo";
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    return { ok: true };
  }
};
function guessType(n = "") {
  const e = n.split(".").pop().toLowerCase();
  return { pdf: "application/pdf", json: "application/json", csv: "text/csv", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", dxf: "application/dxf", svg: "image/svg+xml" }[e] || "application/octet-stream";
}

/* ---------------- adjuntos (facturas en PDF o foto) ---------------- */
function assetsFor(uid) {
  if (!storage) return null;
  return {
    async upload(file) {
      if (file.size > 20 * 1024 * 1024) throw { code: "too-big" };
      const id = Date.now().toString(36) + "-" + String(file.name || "archivo").replace(/[^\w.-]+/g, "_").slice(-60);
      const r = sref(storage, `u/${uid}/adjuntos/${id}`);
      await uploadBytes(r, file, { contentType: file.type || undefined });
      return { id, url: await getDownloadURL(r) };
    }
  };
}

/* ---------------- window.claude (lo que esperan las apps) ---------------- */
window.claude = {
  privado: true,
  async use(name) {
    const u = await ready();
    const ok = usable(u);
    switch (name) {
      case "db": return ok ? (FB ? firebaseDB(u.uid) : localDB(u.uid)) : publicDB();
      case "user": return ok ? { id: async () => u.uid, email: async () => u.email } : null;
      case "assets": return ok ? assetsFor(u.uid) : null;
      case "downloads": return downloads;
      default: return null; // IA de Claude, instalación en el Mac… no existen fuera de Claude
    }
  }
};

/* ---------------- protección de las páginas de las apps ---------------- */
const guard = document.documentElement.dataset.guard;
if (guard) {
  const publicView = guard === "planos" && /^#ver-[a-z0-9]+$/i.test(location.hash || "");
  if (!publicView) {
    document.documentElement.style.visibility = "hidden";
    ready().then(u => {
      if (!usable(u)) { location.replace(new URL("../", location.href).href + "?volver=" + encodeURIComponent(guard)); return; }
      document.documentElement.style.visibility = "";
    });
    document.addEventListener("celta:auth", e => { if (!usable(e.detail)) location.replace(new URL("../", location.href).href); });
  }
}
