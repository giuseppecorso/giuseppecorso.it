---
title: "Aggiornamento non riuscito. La risposta non è una risposta JSON valida"
seoTitle: "«La risposta non è una risposta JSON valida» WordPress: soluzioni"
description: "Salvando un articolo WordPress mostra «Aggiornamento non riuscito. La risposta non è una risposta JSON valida»? Permalink, API REST, indirizzi e plugin."
group: "Accesso e pannello"
order: 20
summary: "L'editor non riesce a salvare perché il server non risponde come previsto. Di solito dipende dai permalink, dall'API REST o da un plugin di sicurezza."
variants:
  - "Pubblicazione non riuscita. La risposta non è una risposta JSON valida"
  - "Updating failed. The response is not a valid JSON response"
sources:
  - label: "WPBeginner, errore JSON non valido"
    url: "https://www.wpbeginner.com/it/wp-tutorials/how-to-fix-the-invalid-json-error-in-wordpress-beginners-guide/"
  - label: "Kinsta, aggiornamento non riuscito"
    url: "https://kinsta.com/it/blog/aggiornamento-fallito-wordpress/"
updated: 2026-11-23
---

## Cosa significa

L'editor a blocchi di WordPress salva i contenuti in background, tramite l'API REST: invia i dati al server e si aspetta una risposta in formato JSON. Se riceve una pagina di errore, un reindirizzamento o un blocco del firewall, non riesce a interpretarla e mostra questo messaggio.

## Cause più frequenti

- **Permalink** da rigenerare, o file `.htaccess` danneggiato.
- **Indirizzi del sito incoerenti** in **Impostazioni → Generali**, ad esempio `http` in uno e `https` nell'altro.
- **Plugin di sicurezza o firewall** che bloccano gli indirizzi `/wp-json/`.
- **Un plugin o il tema** che stampa testo o avvisi prima della risposta.
- **Contenuto misto** HTTP e HTTPS.

## Come risolverlo

1. **Rigenera i permalink**: **Impostazioni → Permalink → Salva le modifiche**.
2. **Controlla gli indirizzi** in **Impostazioni → Generali**: «Indirizzo WordPress» e «Indirizzo sito» devono usare lo stesso protocollo, preferibilmente `https`.
3. **Apri Strumenti → Salute del sito**: se l'API REST ha un problema, WordPress lo segnala qui con un messaggio più preciso.
4. **Disattiva i plugin**, a partire da quelli di sicurezza, e riprova a salvare dopo ognuno.
5. **Guarda la risposta reale**: nel browser apri gli strumenti per sviluppatori, scheda **Rete**, salva l'articolo e apri la richiesta in errore. Il contenuto della risposta indica spesso il plugin o la regola responsabile.
