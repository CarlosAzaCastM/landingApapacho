// Traducción multilingüe para las páginas de menú de Apapacho
// (Comidas, Desayunos y Legado Hidrocálido).
//
// Enfoque: diccionarios estáticos pre-traducidos + intercambio de texto en el
// cliente. Sin llamadas a APIs, sin claves expuestas y sin costo por uso.
// El HTML servido permanece en español (SEO y fallback sin JS intactos);
// este script solo se incluye en las páginas con i18n activado.

import { en } from '../i18n/en';
import { ja } from '../i18n/ja';
import { fr } from '../i18n/fr';
import { zh } from '../i18n/zh';

type Lang = 'es' | 'en' | 'ja' | 'fr' | 'zh';

const DICTIONARIES: Record<Exclude<Lang, 'es'>, Record<string, string>> = { en, ja, fr, zh };
const SUPPORTED: Lang[] = ['es', 'en', 'ja', 'fr', 'zh'];
const HTML_LANG: Record<Lang, string> = { es: 'es', en: 'en', ja: 'ja', fr: 'fr', zh: 'zh-Hans' };
const STORAGE_KEY = 'apapacho-lang';

let currentLang: Lang = 'es';
let applying = false;

// Textos originales en español, para poder volver a 'es' sin recargar.
const originals = new WeakMap<Element, { text?: string; html?: string; attrs?: Record<string, string | null> }>();

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(stored as Lang) ? (stored as Lang) : 'es';
  } catch {
    return 'es';
  }
}

function storeLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Sin almacenamiento disponible: el idioma aplica solo a esta vista.
  }
}

function translate(lang: Lang, key: string): string | undefined {
  if (lang === 'es') return undefined;
  return DICTIONARIES[lang][key];
}

function fillTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => vars[name] ?? match);
}

function varsFor(doc: Document, el: Element, lang: Lang): Record<string, string> {
  const root = doc.querySelector<HTMLElement>('[data-menu-app]');
  const slug = root?.dataset.menuSlug ?? '';
  const dataset = (el as HTMLElement).dataset;
  const nombre = dataset.i18nNombreKey
    ? (translate(lang, dataset.i18nNombreKey) ?? dataset.i18nNombre ?? '')
    : (dataset.i18nNombre ?? translate(lang, `menu.${slug}.nombre`) ?? root?.dataset.menuNombre ?? '');
  return {
    nombre,
    n: dataset.i18nN ?? '',
    year: String(new Date().getFullYear()),
  };
}

function rememberOriginal(el: Element) {
  if (!originals.has(el)) {
    originals.set(el, { text: el.textContent ?? '', html: el.innerHTML, attrs: {} });
  }
  return originals.get(el)!;
}

function applyTextElements(doc: Document, lang: Lang) {
  doc.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n!;
    const original = rememberOriginal(el);
    const translated = translate(lang, key);
    el.textContent =
      lang === 'es' || translated === undefined
        ? (original.text ?? '')
        : fillTemplate(translated, varsFor(doc, el, lang));
  });

  doc.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach((el) => {
    const original = rememberOriginal(el);
    for (const pair of el.dataset.i18nAttr!.split(';')) {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (!attr || !key) continue;
      if (!(attr in original.attrs!)) original.attrs![attr] = el.getAttribute(attr);
      const translated = translate(lang, key);
      const value =
        lang === 'es' || translated === undefined
          ? original.attrs![attr]
          : fillTemplate(translated, varsFor(doc, el, lang));
      if (value === null || value === undefined) el.removeAttribute(attr);
      else el.setAttribute(attr, value);
    }
  });
}

function applyCounters(doc: Document, lang: Lang) {
  // Contador principal: "Mostrando X de Y opciones" (lo reescribe el buscador).
  const counter = doc.querySelector<HTMLElement>('[data-menu-count]');
  if (counter) {
    const original = rememberOriginal(counter);
    const numbers = (counter.textContent ?? '').match(/\d+/g) ?? [];
    const [visible = '', total = ''] = numbers;
    const template = translate(lang, 'search.contador');
    let nextHtml: string;
    if (lang === 'es' || template === undefined) {
      nextHtml =
        visible && total
          ? `Mostrando <strong class="text-apapacho-profundo font-semibold">${visible}</strong> de ${total} opciones`
          : (original.html ?? '');
    } else {
      const filled = fillTemplate(template, { visible, total });
      nextHtml = filled.replace(
        visible,
        `<strong class="text-apapacho-profundo font-semibold">${visible}</strong>`,
      );
    }
    if (counter.innerHTML !== nextHtml) counter.innerHTML = nextHtml;
  }

  // Contadores por sección: "N opción/opciones".
  doc.querySelectorAll<HTMLElement>('[data-section-count]').forEach((el) => {
    const original = rememberOriginal(el);
    const n = (el.textContent ?? '').match(/\d+/)?.[0] ?? '';
    const template = translate(lang, n === '1' ? 'section.opcion' : 'section.opciones');
    const nextText =
      lang === 'es' || template === undefined
        ? n
          ? `${n} ${n === '1' ? 'opción' : 'opciones'}`
          : (original.text ?? '')
        : fillTemplate(template, { n });
    if (el.textContent !== nextText) el.textContent = nextText;
  });

  // Estado vacío: el buscador escribe «consulta» o "esta categoría".
  const emptyQuery = doc.querySelector<HTMLElement>('[data-empty-query]');
  if (emptyQuery && (emptyQuery.textContent ?? '').trim() === 'esta categoría') {
    const translated = translate(lang, 'empty.estaCategoria');
    if (lang !== 'es' && translated !== undefined) emptyQuery.textContent = translated;
  }
}

function applyHeadAndLinks(doc: Document, lang: Lang) {
  const root = doc.querySelector<HTMLElement>('[data-menu-app]');
  const slug = root?.dataset.menuSlug ?? '';

  const title = translate(lang, `menu.${slug}.tituloPagina`);
  if (doc.title !== undefined && title !== undefined) doc.title = title;
  else if (lang === 'es' && root?.dataset.menuTitulo) doc.title = root.dataset.menuTitulo;

  const description = translate(lang, `menu.${slug}.descripcionSeo`);
  const metaDescription = doc.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (metaDescription) {
    if (description !== undefined) metaDescription.content = description;
    else if (lang === 'es' && root?.dataset.menuDescripcion) metaDescription.content = root.dataset.menuDescripcion;
  }
  const ogTitle = doc.querySelector<HTMLMetaElement>('meta[property="og:title"]');
  if (ogTitle && doc.title) ogTitle.content = doc.title;
  const ogDescription = doc.querySelector<HTMLMetaElement>('meta[property="og:description"]');
  if (ogDescription && metaDescription) ogDescription.content = metaDescription.content;

  // Enlaces de WhatsApp: mensaje de reserva en el idioma elegido.
  const messageTemplate = translate(lang, 'wa.mensaje');
  doc.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((link) => {
    const original = rememberOriginal(link);
    if (!original.attrs!.href) original.attrs!.href = link.getAttribute('href');
    if (lang === 'es' || messageTemplate === undefined) {
      if (original.attrs!.href) link.setAttribute('href', original.attrs!.href);
      return;
    }
    try {
      const url = new URL(original.attrs!.href ?? link.href);
      url.searchParams.set('text', fillTemplate(messageTemplate, varsFor(doc, link, lang)));
      link.setAttribute('href', url.toString());
    } catch {
      // Si la URL no se puede procesar, se conserva el enlace original.
    }
  });
}

function applyLanguage(doc: Document, lang: Lang) {
  applying = true;
  try {
    doc.documentElement.lang = HTML_LANG[lang];
    applyTextElements(doc, lang);
    applyCounters(doc, lang);
    applyHeadAndLinks(doc, lang);
    doc.querySelectorAll<HTMLSelectElement>('[data-lang-select]').forEach((select) => {
      select.value = lang;
    });
  } catch {
    // Fallback: la página permanece en español.
  } finally {
    applying = false;
    doc.documentElement.classList.remove('i18n-loading');
  }
}

function isI18nPage(doc: Document): boolean {
  return doc.querySelector('[data-menu-app][data-i18n-enabled="true"]') !== null;
}

function init() {
  currentLang = readStoredLang();
  if (isI18nPage(document)) {
    applyLanguage(document, currentLang);
  } else {
    document.documentElement.classList.remove('i18n-loading');
  }
}

// Cambio de idioma desde el selector (delegación: sobrevive a View Transitions).
document.addEventListener('change', (event) => {
  const target = event.target as HTMLElement;
  if (!target.matches?.('[data-lang-select]')) return;
  const lang = (target as HTMLSelectElement).value as Lang;
  if (!SUPPORTED.includes(lang)) return;
  currentLang = lang;
  storeLang(lang);
  applyLanguage(document, lang);
});

// Traducir el documento entrante ANTES del intercambio para evitar destellos
// al navegar entre las tres páginas (y restablecer español fuera de ellas).
document.addEventListener('astro:before-swap', (event) => {
  const newDocument = (event as unknown as { newDocument: Document }).newDocument;
  if (!newDocument) return;
  if (isI18nPage(newDocument)) {
    applyLanguage(newDocument, currentLang);
  } else {
    newDocument.documentElement.lang = 'es';
    newDocument.documentElement.classList.remove('i18n-loading');
  }
});

document.addEventListener('astro:page-load', init);

// El buscador reescribe los contadores en español al filtrar; retraducirlos.
const counterObserver = new MutationObserver(() => {
  if (applying || currentLang === 'es' || !isI18nPage(document)) return;
  // Solo actuar si el buscador reescribió algún contador en español;
  // así nuestras propias escrituras no disparan un bucle.
  const counterText = document.querySelector('[data-menu-count]')?.textContent ?? '';
  const sectionInSpanish = [...document.querySelectorAll('[data-section-count]')].some((el) =>
    /^\s*\d+ opción/.test(el.textContent ?? ''),
  );
  const emptyInSpanish =
    (document.querySelector('[data-empty-query]')?.textContent ?? '').trim() === 'esta categoría';
  if (!counterText.trimStart().startsWith('Mostrando') && !sectionInSpanish && !emptyInSpanish) return;
  applying = true;
  try {
    applyCounters(document, currentLang);
  } catch {
    // Sin acción: se conserva el texto actual.
  } finally {
    applying = false;
  }
});

function observeCounters() {
  counterObserver.disconnect();
  document
    .querySelectorAll('[data-menu-count], [data-section-count], [data-empty-query]')
    .forEach((el) => counterObserver.observe(el, { childList: true, characterData: true, subtree: true }));
}

document.addEventListener('astro:page-load', observeCounters);

init();
observeCounters();
