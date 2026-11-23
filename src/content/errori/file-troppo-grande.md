---
title: "Il file caricato supera la direttiva upload_max_filesize in php.ini"
seoTitle: "upload_max_filesize WordPress: aumentare la dimensione massima"
description: "WordPress rifiuta il file perché «supera la direttiva upload_max_filesize in php.ini» o risponde 413? Come aumentare la dimensione massima di caricamento."
group: "Caricamenti e risorse"
order: 13
summary: "Il file supera la dimensione massima di caricamento impostata sul server. Il limite si alza dal pannello dell'hosting."
variants:
  - "The uploaded file exceeds the upload_max_filesize directive in php.ini"
  - "413 Request Entity Too Large"
sources:
  - label: "Kinsta, errori WordPress"
    url: "https://kinsta.com/it/blog/errori-wordpress/"
updated: 2026-11-23
---

## Cosa significa

Il server accetta file fino a una dimensione massima. Il limite attuale è indicato in **Media → Aggiungi nuovo file multimediale**, alla voce «Dimensione massima file caricabile». Se il file è più grande, WordPress lo rifiuta con questo messaggio, oppure il server risponde con l'errore **413**.

## Le impostazioni coinvolte

- `upload_max_filesize`: dimensione massima di un singolo file.
- `post_max_size`: dimensione massima dell'intera richiesta, che deve essere uguale o superiore alla precedente.
- Su server nginx, `client_max_body_size`: se è più basso, nginx risponde 413 prima ancora che la richiesta arrivi a WordPress.

## Come risolverlo

1. **Riduci il file**, se possibile: comprimi l'immagine o il PDF, o carica il video su una piattaforma esterna e inseriscilo nella pagina.
2. **Aumenta i limiti dal pannello dell'hosting**, nella sezione di configurazione di PHP, ad esempio:

   ```ini
   upload_max_filesize = 64M
   post_max_size = 64M
   ```

3. **Se l'hosting consente un file `php.ini`** o `.user.ini` nella cartella principale, inserisci lì le stesse righe.
4. **Per errori 413 su nginx**, chiedi all'hosting di aumentare `client_max_body_size`.
5. **Per temi e plugin molto pesanti**, caricali via FTP: estrai l'archivio sul computer e copia la cartella in `wp-content/themes` o `wp-content/plugins`.

Alcuni hosting economici non permettono di superare un limite fisso: in quel caso la soluzione è il caricamento via FTP o un piano diverso.
