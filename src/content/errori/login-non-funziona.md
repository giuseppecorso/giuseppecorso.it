---
title: "Non riesco ad accedere a WordPress: il login si ricarica"
seoTitle: "Login WordPress che si ricarica o non funziona: come risolvere"
description: "Inserisci le credenziali ma WordPress ripresenta la pagina di login, o non ricordi la password? Cookie, indirizzi del sito, plugin e reimpostazione della password."
group: "Accesso e pannello"
order: 18
summary: "Dopo aver inserito le credenziali torni alla pagina di accesso, oppure la password non viene accettata. Cookie, indirizzi del sito o un plugin."
variants:
  - "wp-admin non si apre"
  - "Login page refreshing and redirecting"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

Per tenerti collegato, WordPress salva un cookie nel browser. Se il cookie non viene salvato o non corrisponde all'indirizzo del sito, a ogni accesso WordPress non ti riconosce e ripresenta la pagina di login. Se invece la password non viene accettata, il problema riguarda le credenziali.

## Cause più frequenti

- **Cookie bloccati o vecchi** nel browser.
- **Indirizzi del sito incoerenti**, ad esempio con e senza `www` o `https`.
- **Plugin di sicurezza o di cache** che interferiscono con la pagina di accesso.
- **File `.htaccess`** con regole errate.
- **Password dimenticata** o email di recupero che non arriva.

## Come risolverlo

1. **Cancella cookie e cache** del sito nel browser, oppure prova in una finestra anonima.
2. **Controlla gli indirizzi.** Accedi sempre allo stesso indirizzo; se non coincide con quello impostato, fissalo in `wp-config.php` con `WP_HOME` e `WP_SITEURL` (vedi [troppi reindirizzamenti](/errori-wordpress/troppi-reindirizzamenti/)).
3. **Disattiva i plugin** rinominando via FTP la cartella `wp-content/plugins`, poi riprova ad accedere.
4. **Rinomina `.htaccess`** e, una volta dentro, rigenera i permalink.
5. **Reimposta la password.** Usa «Password dimenticata?» nella pagina di accesso. Se l'email non arriva (vedi [WordPress non invia email](/errori-wordpress/wordpress-non-invia-email/)), dal pannello dell'hosting puoi:
   - con WP-CLI: `wp user update nomeutente --user_pass="nuova-password"`;
   - con phpMyAdmin: nella tabella `users`, campo `user_pass`, inserisci la nuova password scegliendo la funzione **MD5**. Al primo accesso WordPress la converte in un formato più sicuro.
