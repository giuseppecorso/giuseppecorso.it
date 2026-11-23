---
title: "Parse error: syntax error, unexpected"
seoTitle: "«Parse error: syntax error» su WordPress: come risolvere"
description: "WordPress mostra «Parse error: syntax error, unexpected…» dopo una modifica al codice? Come leggere il messaggio e correggere il file via FTP."
group: "Sito non raggiungibile"
order: 7
summary: "Nel codice PHP manca o avanza un carattere, di solito dopo una modifica a functions.php. Il messaggio indica file e riga."
variants:
  - "Errore di sintassi WordPress"
  - "syntax error, unexpected end of file"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

PHP non riesce a leggere un file perché il codice contiene un errore di scrittura: un punto e virgola mancante, una parentesi non chiusa, virgolette tipografiche al posto di quelle dritte. Il messaggio indica il file e la riga approssimativa, ad esempio `in /wp-content/themes/tema/functions.php on line 42`.

## Cause più frequenti

- Codice copiato da una guida e incollato in `functions.php` o in un plugin.
- Una modifica fatta dall'editor di temi del pannello di WordPress.
- Virgolette trasformate in virgolette tipografiche da un editor di testo.

## Come leggere il messaggio

- `unexpected end of file`: manca una parentesi graffa di chiusura `}`.
- `unexpected '}'` o `unexpected ')'`: c'è una parentesi in più, oppure manca quella di apertura.
- `unexpected T_STRING` o `unexpected identifier`: di solito manca un punto e virgola o una virgoletta **nella riga precedente**.
- `unexpected '='`: probabilmente manca il simbolo `$` davanti al nome di una variabile.

## Come risolverlo

1. **Apri il file indicato** via FTP o con il file manager dell'hosting. Il pannello di WordPress, in questa situazione, di solito non è raggiungibile.
2. **Annulla l'ultima modifica**: se hai incollato del codice, toglilo e salva. Il sito torna subito online.
3. **Correggi il codice** controllando la riga indicata e quella precedente, poi reinserisci la modifica.
4. **Se il file è di un plugin o di un tema** che non hai modificato, sostituiscilo con una copia scaricata dalla fonte ufficiale.

Per aggiunte di codice personalizzato è più sicuro usare un tema child o un piccolo plugin dedicato: un errore si corregge senza toccare i file del tema.
