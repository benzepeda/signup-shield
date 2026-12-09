// Demo glue. The library itself is ./signup-shield.js, a copy of dist/index.js
// (regenerate with `npm run build:demo`). No CDN, no network.
import { assess, COUNTRIES, VERSION } from "./signup-shield.js";

const TEXT = {
  en: {
    tagline: "Scores a sign-up for fake-account and bot risk. Runs entirely in your browser.",
    formTitle: "Sample sign-up form",
    name: "Full name",
    email: "Email",
    company: "Company",
    phone: "Phone",
    country: "Country",
    legit: "Legit example",
    bot: "Bot example",
    reset: "Reset",
    resultTitle: "Risk",
    hint: "Updates as you type. Fill time is measured from your first keystroke.",
    json: "Raw result (JSON)",
    footer: "Nothing you type leaves this page. The MX (DNS) check is not available in browsers.",
    noSignals: "No signals. Looks like a person.",
    pick: "Choose…",
    timerIdle: "Fill timer starts when you type.",
    timer: (s) => `Filling for ${s} s`,
    low: "low",
    medium: "medium",
    high: "high",
  },
  es: {
    tagline:
      "Calcula el riesgo de que un registro sea una cuenta falsa o un bot. Todo corre en tu navegador.",
    formTitle: "Formulario de alta de ejemplo",
    name: "Nombre completo",
    email: "Correo",
    company: "Empresa",
    phone: "Teléfono",
    country: "País",
    legit: "Ejemplo legítimo",
    bot: "Ejemplo bot",
    reset: "Limpiar",
    resultTitle: "Riesgo",
    hint: "Se actualiza mientras escribís. El tiempo de llenado se mide desde la primera tecla.",
    json: "Resultado (JSON)",
    footer:
      "Nada de lo que escribís sale de esta página. La consulta de MX (DNS) no existe en el navegador.",
    noSignals: "Sin señales. Parece una persona.",
    pick: "Elegí…",
    timerIdle: "El cronómetro arranca cuando escribís.",
    timer: (s) => `Llenando hace ${s} s`,
    low: "bajo",
    medium: "medio",
    high: "alto",
  },
};

const $ = (id) => document.getElementById(id);
const form = $("signup");
const fields = ["name", "email", "company", "phone", "country", "website"];
const COLORS = { low: "var(--low)", medium: "var(--medium)", high: "var(--high)" };

let lang = navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
let startedAt = null; // real time of the first interaction
let typing = false;
let frozenAt = null; // the bot example "submits" at once: freeze the clock there

function t(key) {
  return TEXT[lang][key];
}

function fillCountries() {
  const select = $("country");
  const current = select.value;
  const names = [...COUNTRIES.values()].sort((a, b) => a.name.localeCompare(b.name));
  select.innerHTML = "";
  select.append(new Option(t("pick"), ""));
  for (const c of names) select.append(new Option(`${c.name} (+${c.callingCode})`, c.code));
  select.value = current;
}

function applyLanguage() {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for (const b of document.querySelectorAll("[data-lang]")) {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  }
  fillCountries();
  update();
}

function markStarted() {
  if (startedAt === null) startedAt = performance.timeOrigin + performance.now();
}

function values() {
  return Object.fromEntries(fields.map((f) => [f, form.elements[f].value]));
}

function update() {
  const v = values();
  const touched = fields.some((f) => v[f]);
  const now = frozenAt ?? performance.timeOrigin + performance.now();
  const result = assess(
    {
      email: v.email,
      name: v.name || undefined,
      company: v.company || undefined,
      phone: v.phone || undefined,
      country: v.country || undefined,
      userAgent: navigator.userAgent,
      honeypot: v.website,
      formStartedAt: startedAt ?? undefined,
      submittedAt: now,
    },
    // The email is required by the library; while the form is still empty, do not shout.
    touched ? {} : { disable: ["email-invalid"] },
  );

  $("score").textContent = String(result.score);
  const badge = $("level");
  badge.textContent = t(result.level);
  badge.style.background = COLORS[result.level];
  const bar = $("bar");
  bar.style.width = `${Math.max(result.score, 2)}%`;
  bar.style.background = COLORS[result.level];

  const list = $("signals");
  list.innerHTML = "";
  if (result.signals.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = t("noSignals");
    list.append(li);
  }
  for (const s of result.signals) {
    const li = document.createElement("li");
    const w = document.createElement("span");
    w.className = "w";
    w.textContent = `+${s.weight}`;
    const d = document.createElement("span");
    const code = document.createElement("code");
    code.textContent = s.id;
    d.append(code, document.createTextNode(` ${s.description}`));
    const ev = document.createElement("span");
    ev.className = "ev";
    ev.textContent = s.evidence;
    li.append(w, d, ev);
    list.append(li);
  }
  $("json").textContent = JSON.stringify(result, null, 2);
  $("timer").textContent =
    startedAt === null ? t("timerIdle") : t("timer")(((now - startedAt) / 1000).toFixed(1));
  return result;
}

function clearForm() {
  form.reset();
  startedAt = null;
  frozenAt = null;
  update();
}

function setButtons(disabled) {
  for (const id of ["legit", "bot", "clear"]) $(id).disabled = disabled;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Types like a person, so the fill time is real (a few seconds).
async function legitExample() {
  clearForm();
  typing = true;
  setButtons(true);
  markStarted();
  const sample = {
    name: "María José López-Núñez",
    email: "maria.lopez@example.com",
    company: "Tortillería La Esperanza",
    phone: "+503 7012 3456",
  };
  for (const [field, text] of Object.entries(sample)) {
    const input = form.elements[field];
    input.focus();
    for (const ch of text) {
      input.value += ch;
      update();
      await sleep(35 + Math.random() * 45);
    }
    await sleep(250);
  }
  form.elements.country.value = "SV";
  typing = false;
  setButtons(false);
  update();
}

// Fills everything at once, the hidden trap field included, like a script would.
function botExample() {
  clearForm();
  markStarted();
  form.elements.name.value = "asdf qwerty";
  form.elements.email.value = "xk29381745@example.net";
  form.elements.company.value = "Company";
  form.elements.phone.value = "12345";
  form.elements.country.value = "US";
  form.elements.website.value = "http://cheap-links.example.net";
  frozenAt = performance.timeOrigin + performance.now();
  update();
}

form.addEventListener("focusin", (e) => {
  if (
    !typing &&
    e.target.id !== "legit" &&
    e.target.id !== "bot" &&
    e.target.tagName !== "BUTTON"
  ) {
    markStarted();
  }
});
form.addEventListener("input", () => {
  frozenAt = null;
  markStarted();
  update();
});
$("legit").addEventListener("click", legitExample);
$("bot").addEventListener("click", botExample);
$("clear").addEventListener("click", clearForm);
for (const b of document.querySelectorAll("[data-lang]")) {
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    applyLanguage();
  });
}

// Keep the timer moving while the visitor fills the form.
setInterval(() => {
  if (startedAt !== null && !typing && frozenAt === null) update();
}, 500);

$("version").textContent = `v${VERSION}`;
applyLanguage();

// Exposed for automated checks of this page.
window.signupShieldDemo = { legitExample, botExample, clearForm, update };
