---
title: "Il link che hai seguito è scaduto"
seoTitle: "«Il link che hai seguito è scaduto» WordPress: come risolvere"
description: "Caricando un tema o un plugin WordPress risponde «Il link che hai seguito è scaduto»? Perché succede e come aumentare i limiti di caricamento."
group: "Caricamenti e risorse"
order: 15
summary: "Compare quasi sempre caricando un tema o un plugin: il file supera i limiti di caricamento o di tempo del server."
variants:
  - "The link you followed has expired"
sources:
  - label: "Kinsta, il link che hai seguito è scaduto"
    url: "https://kinsta.com/it/blog/il-link-che-hai-seguito-e-scaduto/"
updated: 2026-11-23
---

## Cosa significa

Il messaggio è fuorviante: non c'è nessun link scaduto. Quando un caricamento supera i limiti del server, i dati del modulo arrivano a WordPress vuoti, e WordPress non riesce a verificare la richiesta. Il risultato è questo avviso.

## Cause più frequenti

- **Archivio ZIP di un tema o plugin** più grande di `upload_max_filesize` o di `post_max_size`.
- **Tempo massimo di esecuzione** troppo basso per completare l'installazione.
- **Pagina rimasta aperta a lungo** prima di inviare il modulo, più raramente.

## Come risolverlo

1. **Controlla il limite attuale** in **Media → Aggiungi nuovo file multimediale**, alla voce «Dimensione massima file caricabile», e confrontalo con il peso dell'archivio.
2. **Aumenta i limiti** dal pannello dell'hosting, nella configurazione di PHP:

   ```ini
   upload_max_filesize = 64M
   post_max_size = 64M
   max_execution_time = 120
   ```

   Vedi anche [file troppo grande](/errori-wordpress/file-troppo-grande/).
3. **Carica via FTP**, l'alternativa più rapida: estrai l'archivio sul computer, copia la cartella in `wp-content/themes` o `wp-content/plugins`, poi attiva il tema o il plugin dal pannello.
4. **Ricarica la pagina e riprova** se l'errore compare con un'operazione leggera: in quel caso la sessione era scaduta.
