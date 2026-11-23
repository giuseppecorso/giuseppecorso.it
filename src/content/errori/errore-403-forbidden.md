---
title: "Errore 403 Forbidden su WordPress"
seoTitle: "Errore 403 Forbidden su WordPress: cause e soluzioni"
description: "Il sito WordPress o il pannello rispondono «403 Forbidden» o «Accesso negato»? Permessi dei file, .htaccess, plugin di sicurezza e firewall: come risolvere."
group: "Sito non raggiungibile"
order: 9
summary: "Il server rifiuta l'accesso alla pagina. Le cause tipiche sono permessi dei file errati, il file .htaccess o un plugin di sicurezza."
variants:
  - "403 Forbidden"
  - "Accesso negato"
  - "You don't have permission to access this resource"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

Il server ha trovato la pagina richiesta ma non la consegna: secondo le sue regole, chi la chiede non ha il permesso di vederla. Può riguardare tutto il sito, solo il pannello di amministrazione o solo alcune operazioni, come il salvataggio di un articolo.

## Cause più frequenti

- **Permessi di file e cartelle** errati, ad esempio dopo un trasloco.
- **File `.htaccess`** con regole sbagliate o danneggiato.
- **Plugin di sicurezza** che bloccano il tuo indirizzo IP o una specifica operazione.
- **Firewall dell'hosting** (ad esempio ModSecurity) che scambia una richiesta normale per un attacco.
- **File `index.php` mancante** nella cartella principale.

## Come risolverlo

1. **Rinomina il file `.htaccess`** via FTP e ricarica la pagina. Se funziona, rigenera il file da **Impostazioni → Permalink → Salva le modifiche**.
2. **Disattiva i plugin**, a partire da quelli di sicurezza e firewall, rinominando la loro cartella in `wp-content/plugins`.
3. **Controlla i permessi** dal client FTP o dal file manager. I valori consigliati da WordPress sono `755` per le cartelle e `644` per i file. Per `wp-config.php` molti hosting suggeriscono un valore più restrittivo, come `640` o `600`.
4. **Chiedi all'hosting** di controllare il registro del firewall se l'errore compare solo salvando contenuti o inviando moduli: spesso una regola va disattivata per il tuo sito.
5. **Verifica che `index.php`** sia presente nella cartella principale.
