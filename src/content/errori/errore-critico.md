---
title: "Si è verificato un errore critico sul tuo sito web"
seoTitle: "«Si è verificato un errore critico» su WordPress: come risolvere"
description: "WordPress mostra «Si è verificato un errore critico sul tuo sito web»? Cosa significa, le cause più comuni e come rimettere online il sito passo per passo."
group: "Sito non raggiungibile"
order: 1
summary: "Un errore fatale di PHP blocca il caricamento delle pagine. Quasi sempre la causa è un plugin, il tema o una versione di PHP incompatibile."
variants:
  - "C'è stato un errore critico su questo sito web"
  - "Il sito sta riscontrando delle difficoltà tecniche"
  - "There has been a critical error on this website"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
  - label: "WordPress.org, modalità di ripristino"
    url: "https://wordpress.org/documentation/article/recovery-mode/"
updated: 2026-11-23
---

## Cosa significa

Durante il caricamento di una pagina, PHP ha incontrato un'istruzione che non può eseguire e si è fermato. Da WordPress 5.2 il sito mostra questo messaggio al posto di una pagina bianca e invia un'email all'indirizzo dell'amministratore. Nelle versioni precedenti lo stesso problema compariva come [schermata bianca](/errori-wordpress/schermata-bianca/).

## Cause più frequenti

- Un plugin o un tema appena aggiornato, non compatibile con la versione di WordPress o di PHP.
- Un cambio di versione di PHP deciso dall'hosting.
- Memoria PHP insufficiente.
- Codice personalizzato con un errore, ad esempio nel file `functions.php`.
- File danneggiati da un aggiornamento interrotto.

## Come risolverlo

1. **Cerca l'email di ripristino.** WordPress la invia all'amministratore. Contiene il nome del plugin o del tema responsabile e un collegamento per accedere in modalità di ripristino, da cui puoi disattivarlo. Controlla anche lo spam.
2. **Leggi il registro degli errori.** Se l'email non arriva, aggiungi in `wp-config.php`, prima della riga che chiude la configurazione:

   ```php
   define( 'WP_DEBUG', true );
   define( 'WP_DEBUG_LOG', true );
   define( 'WP_DEBUG_DISPLAY', false );
   ```

   L'errore viene scritto in `wp-content/debug.log`, con il file e la riga responsabili. A problema risolto, riporta `WP_DEBUG` a `false`.
3. **Disattiva i plugin.** Via FTP o dal file manager dell'hosting rinomina la cartella `wp-content/plugins`. Se il sito torna visibile, ripristina il nome e rinomina un plugin alla volta fino a trovare quello responsabile.
4. **Escludi il tema** rinominando la cartella del tema attivo in `wp-content/themes`: WordPress passa a un tema predefinito, se è installato.
5. **Ripristina la copia di sicurezza** più recente se nessun passo funziona.

Approfondimento con esempi: [Errore critico su WordPress, cause e soluzioni](/blog/errore-critico-wordpress/).
