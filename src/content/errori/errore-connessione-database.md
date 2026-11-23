---
title: "Errore nello stabilire una connessione al database"
seoTitle: "«Errore nello stabilire una connessione al database» WordPress"
description: "WordPress mostra «Errore nello stabilire una connessione al database»? Come verificare wp-config.php, il server del database e le tabelle danneggiate."
group: "Sito non raggiungibile"
order: 4
summary: "WordPress non riesce a collegarsi al database: credenziali errate in wp-config.php, server del database fermo o tabelle danneggiate."
variants:
  - "Error establishing a database connection"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
  - label: "Kinsta, errore di connessione al database"
    url: "https://kinsta.com/it/blog/errore-nello-stabilire-una-connessione-al-database/"
updated: 2026-11-23
---

## Cosa significa

Tutti i contenuti di WordPress, dagli articoli alle impostazioni, si trovano nel database. Se WordPress non riesce a collegarsi, non ha nulla da mostrare e si ferma con questo messaggio, sia sul sito sia nel pannello.

## Cause più frequenti

- **Credenziali errate** nel file `wp-config.php`, ad esempio dopo un trasloco di hosting o un cambio di password del database.
- **Server del database fermo o sovraccarico**, oppure limiti dell'hosting superati.
- **Tabelle danneggiate.**
- **Sito compromesso**, in casi più rari.

## Come risolverlo

1. **Verifica le credenziali.** Apri `wp-config.php` e confronta questi quattro valori con quelli indicati nel pannello dell'hosting, nella sezione dei database:

   ```php
   define( 'DB_NAME', 'nome_database' );
   define( 'DB_USER', 'utente_database' );
   define( 'DB_PASSWORD', 'password_database' );
   define( 'DB_HOST', 'localhost' );
   ```

   `DB_HOST` non è sempre `localhost`: alcuni hosting usano un indirizzo dedicato.
2. **Reimposta la password del database** dal pannello dell'hosting, se i valori sembrano corretti, e aggiorna `DB_PASSWORD`.
3. **Ripara le tabelle.** Se il pannello di WordPress segnala tabelle non disponibili, aggiungi in `wp-config.php` la riga `define( 'WP_ALLOW_REPAIR', true );`, apri `tuosito.it/wp-admin/maint/repair.php` e avvia la riparazione. Al termine **rimuovi la riga**: la pagina di riparazione è accessibile senza login.
4. **Contatta l'hosting** se le credenziali sono corrette: il server del database potrebbe essere fermo o sovraccarico.
5. **Controlla la sicurezza del sito** se nessuno ha modificato la configurazione e il problema compare all'improvviso.
