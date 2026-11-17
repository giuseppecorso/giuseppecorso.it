// Two languages: Italian (default, at the root) and English (under /en/).
// Layout lives in one place; only the words change, picked from the dictionaries below.
import { SITE } from './site';

export type Lang = 'it' | 'en';

/** Equivalent pages: Italian path -> English path. Pages missing here exist in one language only. */
export const ROUTES: Record<string, string> = {
  '/': '/en/',
  '/progetti/': '/en/projects/',
  '/servizi/': '/en/services/',
  '/chi-sono/': '/en/about/',
  '/contatti/': '/en/contact/',
  '/contatti/grazie/': '/en/contact/thanks/',
  '/contatti/errore/': '/en/contact/error/',
  '/privacy/': '/en/privacy/',
  '/sito-web-bb/': '/en/bnb-website/',
  '/riparazione-sito-wordpress/': '/en/wordpress-repair/',
  '/automazioni-pdf-excel/': '/en/pdf-data-extraction/',
};
const EN_TO_IT: Record<string, string> = Object.fromEntries(Object.entries(ROUTES).map(([it, en]) => [en, it]));

export const langOf = (path: string): Lang => (path.startsWith('/en/') ? 'en' : 'it');

/** The same page in the other language, or null when the page exists in one language only. */
export const alternateOf = (path: string): string | null =>
  (langOf(path) === 'en' ? EN_TO_IT[path] : ROUTES[path]) ?? null;

/** Link to an Italian page (optionally with #hash) in the requested language. */
export const href = (itPath: string, lang: Lang): string => {
  if (lang === 'it') return itPath;
  const [path, hash] = itPath.split('#');
  return (ROUTES[path] ?? '/en/') + (hash ? `#${hash}` : '');
};

const tel = `tel:${SITE.phone.replace(/ /g, '')}`;

export const UI = {
  it: {
    htmlLang: 'it',
    ogLocale: 'it_IT',
    skip: 'Vai al contenuto',
    menu: { label: 'Principale', open: 'Apri il menu', close: 'Chiudi il menu' },
    nav: { home: 'Home', projects: 'Progetti', services: 'Servizi', about: 'Chi sono', contact: 'Contattami' },
    switchTo: { label: 'English', title: 'English version', lang: 'en', flag: 'gb' },
    closing: {
      title: 'Hai un progetto da far partire, o un sito da sistemare?',
      lead: 'Descrivimi la tua esigenza: riceverai una risposta personale, con tempi e costi definiti.',
      cta: 'Richiedi un preventivo',
      projects: 'Guarda i progetti',
    },
    footer: {
      tagline: 'Siti web, automazioni e applicazioni su misura per aziende e professionisti.',
      services: 'Servizi',
      bnb: 'Siti per B&B e case vacanze',
      repair: 'Riparazione siti WordPress',
      pdf: 'Estrazione dati da PDF',
      allServices: 'Tutti i servizi',
      site: 'Il sito',
      kitHost: 'Kit Host Italia',
      profiles: 'Profili',
      privacy: 'Privacy',
    },
    whatsapp: { text: 'Ciao Giuseppe, ti scrivo dal tuo sito.', label: 'Scrivimi su WhatsApp' },
    priceNote: "Prezzi senza IVA: prestazione occasionale con ritenuta d'acconto.",
    landing: {
      quote: 'Richiedi un preventivo gratuito',
      planQuote: 'Richiedi il preventivo',
      phoneLead: 'Preferisci un confronto diretto?',
      callMe: 'Chiamami al',
      prices: 'Prezzi',
      included: 'Cosa ottieni',
      how: 'Come funziona',
      howTitle: 'Dalla richiesta al risultato',
      faq: 'Domande frequenti',
      faqTitle: 'Le risposte prima di iniziare',
      form: 'Preventivo gratuito',
      checklist: ['Preventivo gratuito e senza impegno', 'Risposta personale via email', 'Prezzo e tempi concordati per iscritto prima di iniziare'],
      orWhatsapp: 'In alternativa,',
      writeWhatsapp: 'scrivimi su WhatsApp',
      orCall: 'o chiamami al',
      submit: 'Richiedi il preventivo',
    },
    form: {
      honeypot: 'Lascia vuoto questo campo',
      name: 'Nome',
      email: 'Email',
      emailPlaceholder: 'nome@esempio.it',
      topic: 'Di cosa hai bisogno?',
      topics: {
        sito: 'Un nuovo sito web',
        riparazione: 'Un intervento su un sito esistente',
        automazione: "Un'automazione (PDF, Excel, dati)",
        lavoro: 'Una proposta di lavoro',
        altro: 'Altro',
      },
      message: 'Messaggio',
      messagePlaceholder: 'Descrivi brevemente la tua esigenza',
      consent: "Acconsento all'uso dei miei dati per ricevere una risposta. Ho letto l'",
      privacyLink: 'informativa sulla privacy',
      submit: 'Invia il messaggio',
      hint: 'Riceverai risposta via email. Nessuna newsletter, nessun dato ceduto a terzi.',
    },
    reviews: {
      eyebrow: 'Recensioni',
      title: 'Cosa dicono i clienti',
      average: '4,8',
      averageLabel: (avg: string) => `Voto medio ${avg} su 5. `,
      count: (n: number) => `${n} recensioni su Fiverr`,
      stars: (n: number) => `${n} stelle su 5`,
      countries: { IT: 'Italia', ES: 'Spagna', MX: 'Messico' } as Record<string, string>,
      source: 'Leggi le recensioni originali su Fiverr →',
    },
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    skip: 'Skip to content',
    menu: { label: 'Main', open: 'Open the menu', close: 'Close the menu' },
    nav: { home: 'Home', projects: 'Projects', services: 'Services', about: 'About', contact: 'Contact me' },
    switchTo: { label: 'Italiano', title: 'Versione italiana', lang: 'it', flag: 'it' },
    closing: {
      title: 'Have a project to launch, or a website to fix?',
      lead: 'Tell me what you need: you will get a personal reply with a clear timeline and cost.',
      cta: 'Request a quote',
      projects: 'See the projects',
    },
    footer: {
      tagline: 'Websites, automations and custom applications for businesses and professionals.',
      services: 'Services',
      bnb: 'Websites for B&Bs and holiday rentals',
      repair: 'WordPress website repair',
      pdf: 'PDF data extraction',
      allServices: 'All services',
      site: 'Site',
      kitHost: '',
      profiles: 'Profiles',
      privacy: 'Privacy',
    },
    whatsapp: { text: "Hi Giuseppe, I'm writing from your website.", label: 'Message me on WhatsApp' },
    priceNote: 'No VAT is charged: services are provided as occasional self-employment under Italian law.',
    landing: {
      quote: 'Request a free quote',
      planQuote: 'Request a quote',
      phoneLead: 'Prefer to talk it through?',
      callMe: 'Call me on',
      prices: 'Pricing',
      included: 'What you get',
      how: 'How it works',
      howTitle: 'From request to result',
      faq: 'FAQ',
      faqTitle: 'Answers before you start',
      form: 'Free quote',
      checklist: ['Free, no-obligation quote', 'A personal reply by email', 'Price and timeline agreed in writing before work starts'],
      orWhatsapp: 'Alternatively,',
      writeWhatsapp: 'message me on WhatsApp',
      orCall: 'or call me on',
      submit: 'Request a quote',
    },
    form: {
      honeypot: 'Leave this field empty',
      name: 'Name',
      email: 'Email',
      emailPlaceholder: 'name@example.com',
      topic: 'What do you need?',
      topics: {
        sito: 'A new website',
        riparazione: 'Work on an existing website',
        automazione: 'An automation (PDF, Excel, data)',
        lavoro: 'A job offer',
        altro: 'Something else',
      },
      message: 'Message',
      messagePlaceholder: 'Briefly describe what you need',
      consent: 'I agree to the use of my data to receive a reply. I have read the ',
      privacyLink: 'privacy policy',
      submit: 'Send message',
      hint: 'You will get a reply by email. No newsletters, no data shared with third parties.',
    },
    reviews: {
      eyebrow: 'Reviews',
      title: 'What clients say',
      average: '4.8',
      averageLabel: (avg: string) => `Average rating ${avg} out of 5. `,
      count: (n: number) => `${n} reviews on Fiverr`,
      stars: (n: number) => `${n} out of 5 stars`,
      countries: { IT: 'Italy', ES: 'Spain', MX: 'Mexico' } as Record<string, string>,
      source: 'Read the original reviews on Fiverr →',
    },
  },
} as const;

export { tel };
