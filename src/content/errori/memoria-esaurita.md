---
title: "Fatal error: Allowed memory size exhausted"
seoTitle: "«Allowed memory size exhausted» WordPress: aumentare la memoria"
description: "WordPress segnala «Allowed memory size of … bytes exhausted»? Cosa significa e come aumentare la memoria PHP con WP_MEMORY_LIMIT o dal pannello dell'hosting."
group: "Caricamenti e risorse"
order: 5
summary: "Uno script ha superato la memoria PHP disponibile. Si risolve aumentando il limite, ma conviene capire quale plugin la consuma."
variants:
  - "Errore limite di memoria WordPress"
  - "Allowed memory size of 134217728 bytes exhausted"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

Ogni richiesta PHP ha a disposizione una quantità massima di memoria. Quando un plugin, il tema o un'operazione pesante, come l'elaborazione di un'immagine o un'importazione, la supera, PHP si ferma. Il numero nel messaggio è il limite in byte: 134217728 byte sono 128 MB.

## Cause più frequenti

- Un limite basso impostato dall'hosting, frequente sui piani economici.
- Plugin pesanti o numerosi, costruttori di pagine, negozi WooCommerce con molti prodotti.
- Un plugin con un difetto che consuma memoria senza liberarla.

## Come risolverlo

1. **Aumenta il limite di WordPress.** In `wp-config.php`, prima della riga che chiude la configurazione:

   ```php
   define( 'WP_MEMORY_LIMIT', '256M' );
   ```

   Per le operazioni del pannello di amministrazione esiste anche `WP_MAX_MEMORY_LIMIT`.
2. **Aumenta il limite di PHP.** WordPress non può superare il valore `memory_limit` impostato sul server. Si modifica dal pannello dell'hosting, di solito nella sezione dedicata alla configurazione di PHP, oppure nel file `php.ini` se l'hosting lo consente.
3. **Individua la causa.** Se il limite è già alto, il problema è un componente: il messaggio indica il file in cui la memoria si è esaurita, spesso dentro la cartella di un plugin. Disattivalo e verifica.
4. **Valuta l'hosting.** Se il sito ha bisogno stabilmente di più memoria di quella concessa, serve un piano adeguato.
