---
title: "Errore HTTP nel caricamento delle immagini"
seoTitle: "«Errore HTTP» caricando immagini su WordPress: come risolvere"
description: "Caricando un'immagine nella libreria media WordPress mostra solo «Errore HTTP»? Dimensioni, memoria, nome del file e librerie grafiche: come risolvere."
group: "Caricamenti e risorse"
order: 11
summary: "Il caricamento si interrompe con un generico «Errore HTTP». Di solito l'immagine è troppo pesante per la memoria o i limiti del server."
variants:
  - "HTTP error"
  - "Errore HTTP WordPress libreria media"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
  - label: "Kinsta, errori WordPress"
    url: "https://kinsta.com/it/blog/errori-wordpress/"
updated: 2026-11-23
---

## Cosa significa

Dopo il caricamento, WordPress elabora l'immagine: la ridimensiona e ne crea diverse versioni. Se questa elaborazione fallisce, la libreria media mostra solo «Errore HTTP», senza spiegare il motivo.

## Cause più frequenti

- **Immagine molto grande**, come le foto da fotocamera o smartphone: l'elaborazione supera la memoria o il tempo disponibili.
- **Memoria PHP insufficiente.**
- **Nome del file** con caratteri speciali, apostrofi o accenti.
- **Libreria grafica del server** (Imagick o GD) con un problema o un limite di risorse.
- **Sessione scaduta** o un problema temporaneo del server.

## Come risolverlo

1. **Riprova dopo qualche minuto** e, se puoi, con un altro browser: a volte l'errore è temporaneo.
2. **Riduci l'immagine** prima di caricarla. Per un sito bastano 2000-2500 pixel sul lato lungo: oltre i 2560 pixel WordPress crea comunque una versione ridotta.
3. **Rinomina il file** usando solo lettere, numeri e trattini, ad esempio `camera-doppia-vista-mare.jpg`.
4. **Aumenta la memoria PHP** (vedi [memoria esaurita](/errori-wordpress/memoria-esaurita/)).
5. **Disattiva i plugin** di ottimizzazione delle immagini, uno alla volta, per escludere conflitti.
6. **Chiedi all'hosting** di verificare la libreria Imagick: se è la causa, si può far usare a WordPress la libreria GD.
