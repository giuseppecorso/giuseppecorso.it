---
title: "Non hai il permesso di accedere a questa pagina"
seoTitle: "«Non hai il permesso di accedere a questa pagina» WordPress"
description: "Anche da amministratore WordPress risponde «Non hai il permesso di accedere a questa pagina»? Ruoli, prefisso delle tabelle e plugin: come risolvere."
group: "Accesso e pannello"
order: 17
summary: "L'utente non ha i permessi per quella sezione del pannello. Se succede a un amministratore, spesso c'entra il prefisso delle tabelle o un plugin."
variants:
  - "Spiacente, non ti è permesso accedere a questa pagina"
  - "Sorry, you are not allowed to access this page"
sources:
  - label: "Kinsta, non hai il permesso di accedere a questa pagina"
    url: "https://kinsta.com/it/blog/non-hai-il-permesso-di-accedere-a-questa-pagina/"
  - label: "WPBeginner, errore di accesso alla pagina"
    url: "https://www.wpbeginner.com/it/wp-tutorials/how-to-fix-the-sorry-you-are-not-allowed-to-access-this-page-error-in-wordpress/"
updated: 2026-11-23
---

## Cosa significa

In WordPress ogni ruolo, come amministratore, editore o autore, ha un elenco di azioni consentite. Se l'utente collegato chiede una pagina del pannello fuori dal suo elenco, WordPress risponde con questo messaggio. Per un autore è normale; per un amministratore indica un problema.

## Cause più frequenti

- **Ruolo utente** senza il permesso richiesto, ad esempio un editore che apre le impostazioni.
- **Pagina di un plugin disattivato** o rimosso, aperta da un collegamento salvato.
- **Prefisso delle tabelle cambiato**, ad esempio dopo un trasloco: i ruoli sono salvati con il vecchio prefisso e WordPress non li riconosce più.
- **Aggiornamento non completato** o file danneggiati.

## Come risolverlo

1. **Verifica il ruolo** in **Utenti**, con un altro account amministratore, e assegna quello corretto.
2. **Disattiva i plugin** rinominando via FTP la cartella `wp-content/plugins`, soprattutto quelli che gestiscono ruoli e permessi.
3. **Controlla il prefisso delle tabelle.** Il valore `$table_prefix` in `wp-config.php` deve coincidere con il prefisso delle tabelle nel database. Se le tabelle sono state rinominate, nel database vanno aggiornati anche:
   - nella tabella `options`, la voce `<prefisso>user_roles`;
   - nella tabella `usermeta`, le voci `<prefisso>capabilities` e `<prefisso>user_level`.
4. **Ricarica i file di WordPress** sostituendo via FTP le cartelle `wp-admin` e `wp-includes` con quelle della stessa versione.

La modifica del database richiede attenzione: fai prima una copia di sicurezza.
