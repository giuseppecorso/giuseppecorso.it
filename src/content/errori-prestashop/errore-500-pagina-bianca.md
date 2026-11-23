---
title: "Errore 500 o pagina bianca su PrestaShop"
seoTitle: "Errore 500 o pagina bianca PrestaShop: come risolvere"
description: "Errore 500 o pagina bianca su PrestaShop? Come attivare il debug, leggere i log e trovare il modulo o l'override responsabile."
group: "Negozio non raggiungibile"
order: 1
summary: "Un errore PHP blocca il negozio o il back office. Con la modalità debug PrestaShop mostra il file responsabile: spesso un modulo o un override."
variants:
  - "HTTP ERROR 500 PrestaShop"
  - "PrestaShop schermata bianca"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
  - label: "cdmon, errori PrestaShop più comuni"
    url: "https://helpdesk.cdmon.com/portal/en/kb/articles/how-to-resolve-the-most-common-prestashop-errors"
updated: 2026-11-23
---

## Cosa significa

PrestaShop ha incontrato un errore PHP e si è fermato. Per sicurezza, in produzione il dettaglio non viene mostrato: il risultato è un generico errore 500 o una pagina vuota, sul negozio, nel back office o in entrambi.

## Cause più frequenti

- **Un modulo** appena installato o aggiornato, non compatibile con la versione di PrestaShop o di PHP.
- **Un override** nella cartella `override/` che non corrisponde più al codice di PrestaShop.
- **Memoria PHP** o tempo di esecuzione insufficienti, ad esempio durante un'importazione.
- **File `.htaccess`** con una regola errata.
- **Permessi** di file e cartelle errati dopo un trasloco.

## Come risolverlo

1. **Attiva la modalità debug.** Via FTP apri `config/defines.inc.php` e cambia:

   ```php
   define('_PS_MODE_DEV_', false);
   ```

   in `true`. Ricarica la pagina: al posto dell'errore 500 compare il messaggio completo, con file e riga. Dalla versione 1.7 si attiva anche da **Parametri Avanzati → Prestazioni**, se il back office è raggiungibile. **Disattivala a problema risolto**: mostra dettagli tecnici a tutti i visitatori.
2. **Leggi i log**: quelli del server, dal pannello dell'hosting, e quelli di PrestaShop in `var/logs/` (1.7 e successive) o in `log/` (1.6).
3. **Disattiva il modulo responsabile** rinominando la sua cartella in `modules/`, ad esempio `nomemodulo` in `nomemodulo_off`.
4. **Escludi gli override**: da **Parametri Avanzati → Prestazioni** attiva «Disabilita tutti gli override». Se il back office non si apre, rinomina il file o la cartella dell'override indicato nel messaggio, poi svuota la cache (vedi [modifiche non visibili](/errori-prestashop/modifiche-non-visibili-cache/)).
5. **Aumenta memoria e tempo** dal pannello dell'hosting: PrestaShop 1.7 e 8 richiedono almeno 256 MB di memoria PHP, PrestaShop 9 almeno 512 MB.
6. **Rinomina `.htaccess`** e rigeneralo salvando le impostazioni in **Parametri Negozio → Traffico & SEO**.
