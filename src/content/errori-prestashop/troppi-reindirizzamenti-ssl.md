---
title: "Troppi reindirizzamenti dopo l'attivazione dell'SSL"
seoTitle: "PrestaShop troppi reindirizzamenti (SSL): come risolvere"
description: "Dopo aver attivato l'SSL il negozio PrestaShop va in ERR_TOO_MANY_REDIRECTS? Come sbloccarlo dal database e configurare HTTPS."
group: "Negozio non raggiungibile"
order: 4
summary: "Il negozio rimbalza tra HTTP e HTTPS all'infinito, di solito dopo aver attivato l'SSL senza certificato o con Cloudflare in modalità Flexible."
variants:
  - "ERR_TOO_MANY_REDIRECTS PrestaShop"
  - "PrestaShop HTTPS non funziona"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
  - label: "SupportHost, errore 404 su PrestaShop"
    url: "https://supporthost.com/it/errore-404-prestashop/"
updated: 2026-11-23
---

## Cosa significa

Il browser chiede una pagina, il negozio lo rimanda a un altro indirizzo, che lo rimanda al primo. Dopo una ventina di passaggi il browser si ferma. Con PrestaShop succede quasi sempre intorno all'attivazione di HTTPS, e spesso blocca anche l'accesso al back office.

## Cause più frequenti

- **SSL attivato** in PrestaShop prima che il certificato fosse installato sul dominio.
- **Cloudflare in modalità «Flexible»**: Cloudflare contatta il server in HTTP, PrestaShop lo rimanda in HTTPS, e il ciclo si ripete.
- **Dominio del negozio** diverso da quello usato, ad esempio con e senza `www`.
- **Regole di reindirizzamento** duplicate tra `.htaccess`, hosting e moduli.

## Come risolverlo

1. **Verifica il certificato**: apri `https://` seguito dal tuo dominio. Se il browser segnala un certificato non valido, va prima installato dall'hosting.
2. **Disattiva l'SSL dal database**, se non accedi al back office. In phpMyAdmin, nella tabella `ps_configuration` (con il tuo prefisso), imposta a `0` i valori di `PS_SSL_ENABLED` e `PS_SSL_ENABLED_EVERYWHERE`, poi svuota la cache cancellando il contenuto di `var/cache/` (1.7 e successive).
3. **Controlla il dominio** in **Parametri Negozio → Traffico & SEO**, sezione dell'URL del negozio: deve coincidere con quello usato, con o senza `www`.
4. **Su Cloudflare** imposta la modalità SSL/TLS su **Full** o **Full (strict)**.
5. **Riattiva l'SSL nel modo giusto**: con il certificato installato, in **Parametri Negozio → Generale** attiva prima «Abilita SSL», verifica che il negozio funzioni, poi attiva «Abilita SSL su tutte le pagine».
