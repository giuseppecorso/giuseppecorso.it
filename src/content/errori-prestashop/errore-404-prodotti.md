---
title: "Errore 404 su prodotti e categorie PrestaShop"
seoTitle: "Prodotti e categorie PrestaShop in errore 404: soluzioni"
description: "Prodotti o categorie PrestaShop rispondono «Pagina non trovata»? URL semplificati, .htaccess, mod_rewrite e prodotti disattivati."
group: "Negozio non raggiungibile"
order: 3
summary: "La home si apre ma prodotti e categorie danno «Pagina non trovata». Di solito si risolve rigenerando il file .htaccess."
variants:
  - "Pagina non trovata PrestaShop"
  - "404 Not Found PrestaShop"
sources:
  - label: "SupportHost, errore 404 su PrestaShop"
    url: "https://supporthost.com/it/errore-404-prestashop/"
updated: 2026-11-23
---

## Cosa significa

Con gli URL semplificati attivi, PrestaShop usa indirizzi leggibili come `/scarpe/12-scarpa-running.html`, grazie a regole di riscrittura salvate nel file `.htaccess`. Se le regole mancano o il server non le applica, il negozio risponde con un errore 404. Un 404 su un singolo prodotto, invece, indica di solito un prodotto disattivato o eliminato.

## Cause più frequenti

- **File `.htaccess`** mancante o non aggiornato, ad esempio dopo un trasloco.
- **Modulo di riscrittura del server** (`mod_rewrite`) non attivo.
- **Schema degli URL modificato** in **Traffico & SEO** senza reindirizzamenti.
- **Prodotti o categorie** eliminati, rinominati o disattivati.

## Come risolverlo

1. **Rigenera `.htaccess`.** In **Parametri Negozio → Traffico & SEO** salva le impostazioni senza modificarle: PrestaShop riscrive il file. Se il problema persiste, rinomina prima il file esistente, ad esempio in `.htaccess_old`, e salva di nuovo.
2. **Controlla l'avviso su `mod_rewrite`.** Nella stessa pagina, se il server non supporta la riscrittura degli URL, PrestaShop lo segnala. In quel caso va attivata dall'hosting.
3. **Su server nginx** le regole di PrestaShop vanno inserite nella configurazione del sito: il file `.htaccess` non viene letto.
4. **Per i prodotti disattivati**, dalla versione 1.7 puoi scegliere nella scheda prodotto un reindirizzamento permanente (301) verso la categoria o un prodotto simile, invece di lasciare un 404.
5. **Se hai cambiato lo schema degli URL**, ripristina quello precedente oppure imposta i reindirizzamenti dai vecchi indirizzi ai nuovi.
6. **Controlla i permessi**: `755` per le cartelle e `644` per i file.
