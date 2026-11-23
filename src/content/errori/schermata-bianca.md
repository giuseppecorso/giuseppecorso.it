---
title: "Schermata bianca su WordPress (pagina vuota)"
seoTitle: "Schermata bianca WordPress: cause e soluzioni"
description: "Il sito WordPress mostra una pagina completamente bianca, senza messaggi? Le cause più comuni della schermata bianca e come risolverla passo per passo."
group: "Sito non raggiungibile"
order: 2
summary: "La pagina resta vuota, senza alcun messaggio. È un errore PHP nascosto: di solito un plugin, il tema o la memoria esaurita."
variants:
  - "White Screen of Death"
  - "WordPress pagina bianca"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

WordPress ha incontrato un errore PHP, ma la visualizzazione degli errori è disattivata: il risultato è una pagina vuota. Nelle versioni recenti lo stesso problema compare più spesso come [errore critico](/errori-wordpress/errore-critico/). Può riguardare tutto il sito, solo il pannello di amministrazione o solo alcune pagine.

## Cause più frequenti

- Un plugin in conflitto o non compatibile.
- Il tema, soprattutto dopo un aggiornamento o un cambio di tema.
- [Memoria PHP esaurita](/errori-wordpress/memoria-esaurita/).
- Una pagina in cache, salvata mentre il sito era in errore.

## Come risolverlo

1. **Svuota la cache** del browser e del plugin di cache, se presente, e ricarica la pagina.
2. **Attiva il registro degli errori** in `wp-config.php`, prima della riga che chiude la configurazione:

   ```php
   define( 'WP_DEBUG', true );
   define( 'WP_DEBUG_LOG', true );
   define( 'WP_DEBUG_DISPLAY', false );
   ```

   Ricarica la pagina bianca e apri `wp-content/debug.log`: l'ultima riga indica il file responsabile.
3. **Disattiva i plugin** rinominando via FTP la cartella `wp-content/plugins`, ad esempio in `plugins_old`. Se il sito torna, ripristina il nome e cerca il plugin responsabile rinominandoli uno alla volta.
4. **Escludi il tema** rinominando la cartella del tema attivo in `wp-content/themes`, così WordPress usa un tema predefinito.
5. **Aumenta la memoria PHP** se il registro segnala «Allowed memory size exhausted».

A problema risolto, riporta `WP_DEBUG` a `false`.
