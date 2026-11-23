---
title: "Errore 404 su articoli e pagine WordPress"
seoTitle: "Articoli e pagine WordPress in errore 404: come risolvere"
description: "La home funziona ma articoli e pagine danno errore 404 «Pagina non trovata»? Come rigenerare i permalink e il file .htaccess di WordPress."
group: "Sito non raggiungibile"
order: 8
summary: "La home si apre, ma articoli e pagine rispondono «Pagina non trovata». Quasi sempre si risolve rigenerando i permalink."
variants:
  - "Pagina non trovata WordPress"
  - "404 Not Found"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

WordPress usa indirizzi leggibili, come `/chi-siamo/`, grazie a regole di riscrittura salvate nel file `.htaccess` (su server Apache) o nella configurazione del server (su nginx). Se queste regole mancano o non funzionano, il server cerca una cartella che non esiste e risponde con un errore 404.

## Cause più frequenti

- Trasloco del sito su un nuovo hosting o in una nuova cartella.
- File `.htaccess` cancellato o sovrascritto da un plugin.
- Modulo di riscrittura del server (`mod_rewrite`) non attivo.
- Un tipo di contenuto personalizzato con lo stesso nome di una pagina.

## Come risolverlo

1. **Rigenera i permalink.** Nel pannello entra in **Impostazioni → Permalink** e premi **Salva le modifiche** senza cambiare nulla. Risolve la maggior parte dei casi.
2. **Controlla il file `.htaccess`** nella cartella principale. Su Apache deve contenere il blocco standard di WordPress:

   ```apache
   # BEGIN WordPress
   <IfModule mod_rewrite.c>
   RewriteEngine On
   RewriteBase /
   RewriteRule ^index\.php$ - [L]
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule . /index.php [L]
   </IfModule>
   # END WordPress
   ```

   Se il sito è in una sottocartella, `RewriteBase` e l'ultima regola devono indicarla.
3. **Su server nginx** la regola va nella configurazione del sito: `try_files $uri $uri/ /index.php?$args;`. Se non hai accesso, chiedi all'hosting.
4. **Per i tipi di contenuto personalizzati**, verifica che nessuna pagina abbia lo stesso slug, poi rigenera i permalink.
5. **Chiedi all'hosting di attivare `mod_rewrite`** se nulla funziona.
