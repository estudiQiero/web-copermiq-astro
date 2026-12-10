// ================= i18n: traductor de la web en el navegador =================
// 2026-12-07, a petición de Miq: "cuando elijamos Català en el menú de
// idioma, toda la web se va a traducir al catalán; cuando se elija
// Castellano pasará a la lengua original".
//
// Cómo funciona (sin tocar el markup de ningún componente):
//   · El HTML sigue siendo castellano (idioma original, y lo que ve Google).
//   · Al elegir català se carga (bajo demanda) `ca.json`, un diccionario
//     { "texto exacto en español": "traducció" } y se recorre el DOM:
//       - cada elemento cuyo contenido es solo texto + marcado en línea
//         (<strong>, <a>, <br>…) es UNA unidad, y su clave es su innerHTML
//         normalizado (espacios colapsados) — así una frase con un enlace
//         en medio se traduce entera, con su orden propio en català;
//       - cualquier otro nodo de texto suelto es una unidad por sí mismo;
//       - placeholder / aria-label / title / alt también se traducen.
//   · Un MutationObserver traduce lo que los scripts de la página
//     inserten después (mensajes de /cuenta, desplegables, etc.).
//   · Al volver a castellano se restaura cada unidad a su original.
//   · Un texto que NO esté en el diccionario se queda en castellano —
//     nunca rompe nada. `npm run i18n:check` (ver scripts/) lista los que
//     faltan.
// Se salta todo lo marcado con translate="no", data-no-i18n o data-i18n
// (esos ya los gestiona el glosario compartido con la app, ver index.js).
// ==============================================================================

import glossary from './shared-glossary.json';

export const LANG_STORAGE_KEY = 'copermiq-lang';

const INLINE = new Set(['A', 'STRONG', 'EM', 'B', 'I', 'SPAN', 'BR', 'SMALL', 'CODE', 'SUP', 'SUB', 'ABBR', 'MARK', 'U', 'WBR']);
const SKIP = new Set(['SCRIPT', 'STYLE', 'SVG', 'NOSCRIPT', 'TEMPLATE', 'TEXTAREA', 'PRE', 'IFRAME', 'OPTION']);
const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];

export function normKey(s) {
  return String(s).replace(/\s+/g, ' ').trim();
}

function isSkipped(el) {
  if (SKIP.has(el.tagName.toUpperCase())) return true;
  if (el.getAttribute('translate') === 'no') return true;
  if (el.hasAttribute('data-no-i18n') || el.hasAttribute('data-i18n')) return true;
  return false;
}

function isInlineOnly(el) {
  for (const c of el.children) {
    if (!INLINE.has(c.tagName.toUpperCase())) return false;
    if (c.hasAttribute('data-i18n') || c.getAttribute('translate') === 'no') return false;
    if (!isInlineOnly(c)) return false;
  }
  return true;
}

function hasDirectText(el) {
  for (const n of el.childNodes) {
    if (n.nodeType === 3 && n.nodeValue.trim()) return true;
  }
  return false;
}

// Devuelve las unidades traducibles bajo `root` (incluido): {kind, node, key, attr?}
export function collectUnits(root, out = []) {
  if (!root) return out;
  if (root.nodeType === 3) {
    const k = normKey(root.nodeValue);
    if (k) out.push({ kind: 'text', node: root, key: k });
    return out;
  }
  if (root.nodeType !== 1) return out;
  const el = root;
  if (isSkipped(el)) return out;

  for (const a of ATTRS) {
    if (el.hasAttribute(a)) {
      const k = normKey(el.getAttribute(a));
      if (k) out.push({ kind: 'attr', node: el, attr: a, key: k });
    }
  }

  if (hasDirectText(el) && isInlineOnly(el)) {
    out.push({ kind: 'html', node: el, key: normKey(el.innerHTML) });
    // Los atributos de los hijos en línea (p. ej. title de un <a>) también.
    el.querySelectorAll('*').forEach((c) => {
      for (const a of ATTRS) {
        if (c.hasAttribute(a)) {
          const k = normKey(c.getAttribute(a));
          if (k) out.push({ kind: 'attr', node: c, attr: a, key: k });
        }
      }
    });
    return out;
  }
  for (const n of el.childNodes) {
    if (n.nodeType === 3) {
      const k = normKey(n.nodeValue);
      if (k) out.push({ kind: 'text', node: n, key: k });
    } else if (n.nodeType === 1) {
      collectUnits(n, out);
    }
  }
  return out;
}

// ---------- estado ----------
let dict = null;
let observer = null;
let records = []; // {kind, node, attr, orig, trKey, origKey}
const recordOf = new WeakMap(); // node -> {attr?: record}
let currentLocale = 'es';

function currentValue(u) {
  if (u.kind === 'html') return normKey(u.node.innerHTML);
  if (u.kind === 'text') return normKey(u.node.nodeValue);
  return normKey(u.node.getAttribute(u.attr));
}

function slot(node, attr) {
  let m = recordOf.get(node);
  if (!m) { m = {}; recordOf.set(node, m); }
  return { m, id: attr || '_' };
}

function translateUnits(units) {
  for (const u of units) {
    const { m, id } = slot(u.node, u.attr);
    const rec = m[id];
    if (rec && rec.trKey === u.key) continue; // ya traducido
    const tr = dict[u.key];
    if (!tr) continue;
    const orig = u.kind === 'html' ? u.node.innerHTML
      : u.kind === 'text' ? u.node.nodeValue
      : u.node.getAttribute(u.attr);
    if (u.kind === 'html') {
      u.node.innerHTML = tr;
    } else if (u.kind === 'text') {
      const v = u.node.nodeValue;
      const lead = v.match(/^\s*/)[0];
      const trail = v.match(/\s*$/)[0];
      u.node.nodeValue = lead + tr + trail;
    } else {
      u.node.setAttribute(u.attr, tr);
    }
    const next = { kind: u.kind, node: u.node, attr: u.attr, orig, origKey: u.key, trKey: currentValue(u) };
    // el original se conserva solo la primera vez; si el script de la página
    // cambia el texto, `orig` pasa a ser ese nuevo texto en castellano.
    m[id] = next;
    records.push(next);
  }
}

function translateRoot(root) {
  translateUnits(collectUnits(root));
}

function translateHead() {
  const t = dict[normKey(document.title)];
  if (t) { document.title = t; }
  document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]').forEach((m) => {
    const c = m.getAttribute('content');
    const r = c && dict[normKey(c)];
    if (r) { m.dataset.i18nOrig = c; m.setAttribute('content', r); }
  });
}

function revertHead() {
  if (document.documentElement.dataset.i18nTitle) {
    document.title = document.documentElement.dataset.i18nTitle;
    delete document.documentElement.dataset.i18nTitle;
  }
  document.querySelectorAll('meta[data-i18n-orig]').forEach((m) => {
    m.setAttribute('content', m.dataset.i18nOrig);
    delete m.dataset.i18nOrig;
  });
}

function revertAll() {
  for (const r of records) {
    const cur = r.kind === 'html' ? r.node.innerHTML
      : r.kind === 'text' ? r.node.nodeValue
      : r.node.getAttribute && r.node.getAttribute(r.attr);
    if (cur == null) continue;
    if (normKey(cur) !== r.trKey) continue; // lo cambió un script: no se pisa
    if (r.kind === 'html') r.node.innerHTML = r.orig;
    else if (r.kind === 'text') r.node.nodeValue = r.orig;
    else r.node.setAttribute(r.attr, r.orig);
    const m = recordOf.get(r.node);
    if (m) delete m[r.attr || '_'];
  }
  records = [];
}

function startObserver() {
  if (observer || typeof MutationObserver === 'undefined') return;
  observer = new MutationObserver((muts) => {
    const roots = new Set();
    for (const mu of muts) {
      if (mu.type === 'childList') {
        mu.addedNodes.forEach((n) => roots.add(n.nodeType === 1 || n.nodeType === 3 ? (n.nodeType === 3 ? n.parentElement : n) : null));
        if (mu.target.nodeType === 1) roots.add(mu.target);
      } else if (mu.type === 'characterData') {
        if (mu.target.parentElement) roots.add(mu.target.parentElement);
      } else if (mu.type === 'attributes') {
        roots.add(mu.target);
      }
    }
    roots.delete(null);
    observer.disconnect();
    try {
      if (dict) {
        roots.forEach((r) => {
          // Subimos al elemento "unidad" que contiene al nodo cambiado para
          // que una frase con inline se vuelva a evaluar entera.
          let top = r;
          while (top.parentElement && top.parentElement !== document.body && INLINE.has(top.tagName.toUpperCase())) top = top.parentElement;
          translateRoot(top);
        });
      }
    } finally {
      observe();
    }
  });
  observe();
}

function observe() {
  if (!observer) return;
  observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}

function stopObserver() {
  if (observer) { observer.disconnect(); observer = null; }
}

async function loadDict(locale) {
  if (locale === 'ca') {
    const mod = await import('./ca.json');
    return mod.default || mod;
  }
  return null;
}

// Elementos con data-i18n="Texto en español": se traducen con el glosario
// compartido con la app (shared-glossary.json).
function applyGlossary(locale) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const term = el.getAttribute('data-i18n');
    if (!term) return;
    el.textContent = locale === 'es' ? term : (glossary.terms?.[term]?.[locale] ?? term);
  });
}

export function getStoredLanguage() {
  try {
    const v = localStorage.getItem(LANG_STORAGE_KEY);
    return v === 'ca' ? 'ca' : v === 'es' ? 'es' : null;
  } catch { return null; }
}

export function getLanguage() { return currentLocale; }

// Cambia el idioma de TODA la página. `persist:false` para no escribir en
// localStorage ni contar como elección del visitante (p. ej. al aplicar el
// idioma de la cuenta al iniciar sesión, que se guarda aparte en app_config).
// Cada llamada cancela a la anterior que siga cargando el diccionario, así
// que elegir català y enseguida castellano siempre acaba en castellano.
let seq = 0;
let userChose = false;

// ¿Ha elegido el visitante un idioma en esta página? Si sí, el idioma que
// venga de la cuenta (app_config) no debe pisarlo.
export function hasUserChosen() { return userChose; }

export async function setSiteLanguage(locale, { persist = true } = {}) {
  const next = locale === 'ca' ? 'ca' : 'es';
  if (typeof document === 'undefined') return;
  const my = ++seq;
  if (persist) {
    userChose = true;
    try { localStorage.setItem(LANG_STORAGE_KEY, next); } catch { /* sin storage: no pasa nada */ }
  }
  if (next === 'ca') {
    if (!dict) {
      const d = await loadDict('ca');
      if (my !== seq) return; // se pidió otro idioma mientras cargaba
      dict = d;
    }
    if (currentLocale !== 'ca') {
      currentLocale = 'ca';
      document.documentElement.lang = 'ca';
      stopObserver();
      document.documentElement.dataset.i18nTitle = document.documentElement.dataset.i18nTitle || document.title;
      translateHead();
    }
    applyGlossary('ca');
    translateRoot(document.body);
    startObserver();
  } else if (currentLocale !== 'es') {
    currentLocale = 'es';
    stopObserver();
    revertAll();
    revertHead();
    applyGlossary('es');
    document.documentElement.lang = 'es';
  } else {
    applyGlossary('es');
    document.documentElement.lang = 'es';
  }
  document.dispatchEvent(new CustomEvent('copermiq:languagechange', { detail: { locale: next } }));
}

// Al cargar cada página: si el visitante ya eligió català, se aplica.
// `fixed`: páginas con su propia versión escrita en cada idioma (las guías).
//  - 'es': el contenido ya está en castellano, no se traduce nada.
//  - 'ca': el contenido ya está en català; solo se traducen cabecera y pie, y
//    si el visitante aún no había elegido idioma se recuerda català para que
//    al navegar al resto de la web siga en català.
export function initSiteLanguage({ fixed = null } = {}) {
  if (fixed === 'es') return;
  const stored = getStoredLanguage();
  if (fixed === 'ca' || stored === 'ca') {
    const persist = fixed === 'ca' && stored === null;
    const run = () => setSiteLanguage('ca', { persist });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
    else run();
  }
}
