// Índice de guías por idioma + textos de la interfaz de las páginas de guías.
// Las guías viven en es.js / ca.js (mismo orden y mismas `key`).
import { guidesEs } from './es.js';
import { guidesCa } from './ca.js';

export const BASE = { es: '/guias', ca: '/ca/guies' };
export const UPDATED_ISO = '2026-12-09';

export function getGuides(lang) {
  return lang === 'ca' ? guidesCa : guidesEs;
}

export function guideUrl(lang, guide) {
  return `${BASE[lang]}/${guide.slug}`;
}

export const UI = {
  es: {
    locale: 'es-ES',
    home: 'Inicio',
    hubName: 'Guías',
    eyebrow: 'Guías',
    hubTitle: 'Guías para autónomos: facturas, impuestos y gastos',
    hubDescription:
      'Guías claras para autónomos en España: cómo hacer una factura, los modelos 303 y 130, los gastos deducibles y el calendario fiscal trimestral.',
    hubLede: 'Explicado sin jerga y con ejemplos: lo que necesitas saber para llevar tu facturación y tus impuestos al día.',
    updatedLabel: 'Actualizado en',
    updatedValue: 'diciembre de 2026',
    toc: 'En esta guía',
    sources: 'Fuentes oficiales',
    related: 'Sigue leyendo',
    read: 'Leer la guía',
    ctaButton: 'Inicia tu prueba con la versión LT',
    disclaimer:
      'Esta guía es informativa y no sustituye el consejo de un gestor o asesor fiscal. Las cifras y los plazos corresponden a las fuentes oficiales indicadas, consultadas en diciembre de 2026: confírmalos antes de presentar nada.',
    otherLangLabel: 'Català',
    otherLangName: 'Leer en catalán',
    breadcrumb: 'Ruta de navegación',
    allGuides: 'Todas las guías',
    publisher: 'Copermiq',
  },
  ca: {
    locale: 'ca-ES',
    home: 'Inici',
    hubName: 'Guies',
    eyebrow: 'Guies',
    hubTitle: 'Guies per a autònoms: factures, impostos i despeses',
    hubDescription:
      'Guies clares per a autònoms a Espanya: com fer una factura, els models 303 i 130, les despeses deduïbles i el calendari fiscal trimestral.',
    hubLede: 'Explicat sense argot i amb exemples: el que has de saber per portar la teva facturació i els teus impostos al dia.',
    updatedLabel: 'Actualitzat al',
    updatedValue: 'desembre de 2026',
    toc: 'En aquesta guia',
    sources: 'Fonts oficials',
    related: 'Continua llegint',
    read: 'Llegir la guia',
    ctaButton: 'Inicia la teva prova amb la versió LT',
    disclaimer:
      'Aquesta guia és informativa i no substitueix el consell d\'un gestor o assessor fiscal. Les xifres i els terminis corresponen a les fonts oficials indicades, consultades al desembre de 2026: confirma\'ls abans de presentar res.',
    otherLangLabel: 'Castellano',
    otherLangName: 'Llegir en castellà',
    breadcrumb: 'Ruta de navegació',
    allGuides: 'Totes les guies',
    publisher: 'Copermiq',
  },
};
