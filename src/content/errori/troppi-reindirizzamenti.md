---
title: "La pagina non funziona: troppi reindirizzamenti"
seoTitle: "WordPress «troppi reindirizzamenti» (ERR_TOO_MANY_REDIRECTS)"
description: "Il sito WordPress va in errore ERR_TOO_MANY_REDIRECTS, «troppi reindirizzamenti»? Indirizzi del sito, HTTPS, Cloudflare e plugin: come risolvere."
group: "Sito non raggiungibile"
order: 10
summary: "Il sito rimanda il browser da un indirizzo all'altro in un ciclo infinito. Di solito dipende da HTTPS o dagli indirizzi del sito."
variants:
  - "ERR_TOO_MANY_REDIRECTS"
  - "Reindirizzamento eseguito troppe volte"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

Il browser chiede una pagina e il sito risponde «vai a quest'altro indirizzo». Il nuovo indirizzo rimanda però al primo, e così via. Dopo una ventina di passaggi il browser si arrende e mostra l'errore.

## Cause più frequenti

- **Indirizzi del sito incoerenti**: `http` e `https`, oppure con e senza `www`, impostati in modo diverso in WordPress e sul server.
- **Cloudflare in modalità SSL «Flexible»** con un sito che a sua volta forza HTTPS.
- **Plugin di reindirizzamento, HTTPS o cache** in conflitto tra loro o con le regole del server.
- **Cookie del browser** non aggiornati, nel caso del pannello di amministrazione.

## Come risolverlo

1. **Cancella i cookie del sito** nel browser e riprova, oppure apri il sito in una finestra anonima.
2. **Imposta gli indirizzi corretti.** Se non accedi al pannello, aggiungi in `wp-config.php`, prima della riga che chiude la configurazione, l'indirizzo esatto del sito:

   ```php
   define( 'WP_HOME', 'https://www.tuosito.it' );
   define( 'WP_SITEURL', 'https://www.tuosito.it' );
   ```

   I due valori devono coincidere con l'indirizzo davvero usato: `https` se hai il certificato, con o senza `www` secondo la tua scelta.
3. **Su Cloudflare** imposta la modalità SSL/TLS su **Full** o **Full (strict)** invece di **Flexible**.
4. **Disattiva i plugin** di reindirizzamento, HTTPS e cache rinominando la loro cartella in `wp-content/plugins`.
5. **Controlla `.htaccess`** e le regole del server: un reindirizzamento verso HTTPS impostato sia sul server sia in un plugin può creare il ciclo.
