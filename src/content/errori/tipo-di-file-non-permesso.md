---
title: "Spiacente, questo tipo di file non è permesso per motivi di sicurezza"
seoTitle: "«Tipo di file non permesso per motivi di sicurezza» WordPress"
description: "WordPress rifiuta un file con «Spiacente, questo tipo di file non è permesso per motivi di sicurezza»? Perché succede (SVG, font, file rinominati) e come fare."
group: "Caricamenti e risorse"
order: 12
summary: "WordPress accetta solo alcuni tipi di file. SVG, font e file con estensione non corrispondente al contenuto vengono rifiutati."
variants:
  - "Questo tipo di file non è consentito per motivi di sicurezza"
  - "Sorry, this file type is not permitted for security reasons"
sources:
  - label: "Kinsta, errori WordPress"
    url: "https://kinsta.com/it/blog/errori-wordpress/"
updated: 2026-11-23
---

## Cosa significa

Per sicurezza, WordPress consente di caricare solo un elenco di formati comuni: immagini (JPG, PNG, GIF, WebP), documenti (PDF, Word, Excel), audio e video. Controlla anche che il contenuto del file corrisponda all'estensione. Tutto il resto viene rifiutato con questo messaggio.

## Cause più frequenti

- **File SVG**: non sono ammessi perché possono contenere codice eseguibile.
- **Font**, archivi o formati specifici di un programma.
- **Estensione non corrispondente**, ad esempio un file PNG rinominato in `.jpg`.
- **Ruolo utente** senza il permesso di caricare un certo tipo di file, nei siti multisito.

## Come risolverlo

1. **Converti il file** in un formato ammesso, se possibile: ad esempio un logo SVG in PNG o WebP.
2. **Verifica l'estensione**: apri il file e salvalo di nuovo nel formato giusto invece di rinominarlo.
3. **Per gli SVG** usa un plugin dedicato che pulisce il codice del file prima di accettarlo. Non disattivare il controllo per tutti i file.
4. **Per altri formati** si può estendere l'elenco con un piccolo filtro sul gancio `upload_mimes`, limitato al formato che ti serve.

Esiste anche un'impostazione, `ALLOW_UNFILTERED_UPLOADS`, che toglie ogni controllo: è sconsigliata, perché espone il sito al caricamento di file pericolosi.
