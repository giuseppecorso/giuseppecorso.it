---
title: "Errore 500 Internal Server Error su WordPress"
seoTitle: "Errore 500 Internal Server Error su WordPress: come risolvere"
description: "Il sito WordPress risponde con «500 Internal Server Error»? Le cause più comuni, dal file .htaccess ai plugin, e come risolvere passo per passo."
group: "Sito non raggiungibile"
order: 3
summary: "Il server non riesce a completare la richiesta. Le cause più comuni sono un file .htaccess danneggiato, un plugin o la memoria PHP."
variants:
  - "Errore interno del server"
  - "HTTP ERROR 500"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

Il server ha ricevuto la richiesta ma qualcosa è andato storto prima di poter rispondere. Il messaggio è generico: la causa precisa si trova nel registro degli errori del server, consultabile dal pannello dell'hosting.

## Cause più frequenti

- Un file `.htaccess` danneggiato, spesso modificato da un plugin.
- Un plugin o un tema in errore.
- Memoria PHP insufficiente.
- Una versione di PHP incompatibile con plugin o tema.
- File di WordPress danneggiati.

## Come risolverlo

1. **Controlla il registro degli errori** dal pannello dell'hosting: spesso indica direttamente il file responsabile.
2. **Rinomina il file `.htaccess`** nella cartella principale del sito, ad esempio in `.htaccess_old`, e ricarica il sito. Se funziona, entra in **Impostazioni → Permalink** e salva senza modifiche: WordPress crea un nuovo `.htaccess` corretto.
3. **Disattiva i plugin** rinominando via FTP la cartella `wp-content/plugins`, poi cerca quello responsabile rinominandoli uno alla volta.
4. **Prova un tema predefinito** rinominando la cartella del tema attivo.
5. **Aumenta la memoria PHP** (vedi [memoria esaurita](/errori-wordpress/memoria-esaurita/)).
6. **Ricarica i file di WordPress**: scarica la stessa versione da wordpress.org e sostituisci via FTP le cartelle `wp-admin` e `wp-includes`. Non toccare `wp-content` né `wp-config.php`.

Se il sito usa un server nginx, il file `.htaccess` non viene letto: in quel caso conviene partire dal registro degli errori e dai plugin.
