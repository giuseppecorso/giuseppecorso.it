// The two error libraries: texts, URLs and the pencil illustration of each group.
import type { ImageMetadata } from 'astro';
import { ERROR_GROUPS, PS_ERROR_GROUPS } from '../../errori';
import wpOffline from '../../assets/errori/wp-offline.jpg';
import wpAdmin from '../../assets/errori/wp-admin.jpg';
import wpUpload from '../../assets/errori/wp-upload.jpg';
import psOffline from '../../assets/errori/ps-offline.jpg';
import psBackoffice from '../../assets/errori/ps-backoffice.jpg';
import psCatalog from '../../assets/errori/ps-catalog.jpg';
import charRepair from '../../assets/personaggio/personaggio-attrezzi.jpg';

export interface ErrorGroup { name: string; image: ImageMetadata; alt: string; }
export interface ErrorLibrary {
  collection: 'errori' | 'erroriPrestashop';
  base: string;
  platform: string;
  seoTitle: string;
  description: (n: number) => string;
  heading: [string, string];
  lead: (n: number) => string;
  character: ImageMetadata;
  characterAlt: string;
  groups: ErrorGroup[];
  quick: string;
  experience: string;
  other: { href: string; text: string };
}

const g = (names: readonly string[], images: [ImageMetadata, string][]): ErrorGroup[] =>
  names.map((name, i) => ({ name, image: images[i][0], alt: images[i][1] }));

export const LIBRARIES: Record<'wordpress' | 'prestashop', ErrorLibrary> = {
  wordpress: {
    collection: 'errori',
    base: '/errori-wordpress/',
    platform: 'WordPress',
    seoTitle: 'Errori WordPress: cause e soluzioni — Giuseppe Corso',
    description: (n) => `I ${n} errori WordPress più comuni, dall'errore critico al database: cosa significano e come risolverli passo per passo.`,
    heading: ['Il tuo sito mostra un errore?', 'Ecco cosa significa'],
    lead: (n) => `I ${n} errori WordPress più frequenti, spiegati uno per uno: cosa significano, le cause più comuni e come risolverli passo per passo. Se preferisci non intervenire da solo, lo sistemo io.`,
    character: charRepair,
    characterAlt: 'Giuseppe Corso disegnato a matita con la cassetta degli attrezzi',
    groups: g(ERROR_GROUPS, [
      [wpOffline, 'Disegno a matita di un monitor spento collegato a una presa'],
      [wpAdmin, 'Disegno a matita di un lucchetto chiuso e di una chiave accanto a un portatile'],
      [wpUpload, 'Disegno a matita di una nuvola con una freccia verso l’alto e una fila di cornici e documenti da caricare'],
    ]),
    quick: 'Sito fermo e nessuna voglia di rischiare?',
    experience: 'Lavoro con WordPress dal 2013.',
    other: { href: '/errori-prestashop/', text: 'Hai un negozio PrestaShop? Consulta la guida agli errori PrestaShop' },
  },
  prestashop: {
    collection: 'erroriPrestashop',
    base: '/errori-prestashop/',
    platform: 'PrestaShop',
    seoTitle: 'Errori PrestaShop: cause e soluzioni — Giuseppe Corso',
    description: (n) => `I ${n} errori PrestaShop più comuni, dall'errore 500 al checkout: cosa significano e come risolverli, versione per versione.`,
    heading: ['Il tuo negozio PrestaShop ha un problema?', 'Ecco come risolverlo'],
    lead: (n) => `I ${n} problemi PrestaShop più frequenti, spiegati uno per uno, con le differenze tra le versioni 1.6, 1.7, 8 e 9. Se il negozio è fermo e preferisci non rischiare, lo sistemo io.`,
    character: charRepair,
    characterAlt: 'Giuseppe Corso disegnato a matita con la cassetta degli attrezzi',
    groups: g(PS_ERROR_GROUPS, [
      [psOffline, 'Disegno a matita di una vetrina di negozio chiusa con un triangolo di avviso'],
      [psBackoffice, 'Disegno a matita di un monitor con grafici e interruttori, un ingranaggio e un cacciavite'],
      [psCatalog, 'Disegno a matita di scaffali di magazzino con scatole e una lente di ingrandimento'],
    ]),
    quick: 'Negozio fermo e ordini a rischio?',
    experience: 'Lavoro con PrestaShop su cataloghi di migliaia di articoli.',
    other: { href: '/errori-wordpress/', text: 'Hai un sito WordPress? Consulta la guida agli errori WordPress' },
  },
};
