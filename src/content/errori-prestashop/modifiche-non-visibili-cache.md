---
title: "Le modifiche non compaiono nel negozio PrestaShop"
seoTitle: "Modifiche non visibili su PrestaShop: svuotare la cache"
description: "Hai cambiato prezzi, testi o grafica ma il negozio PrestaShop mostra la versione vecchia? Come svuotare cache, Smarty e CCC."
group: "Back office"
order: 8
summary: "Il negozio continua a mostrare prezzi, testi o stili vecchi. Quasi sempre è la cache di PrestaShop, del tema o del browser."
variants:
  - "PrestaShop svuotare la cache"
  - "PrestaShop CSS non aggiornato"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
updated: 2026-11-23
---

## Cosa significa

Per essere veloce, PrestaShop conserva copie già pronte di pagine, template e fogli di stile. Se una modifica non aggiorna queste copie, il negozio continua a mostrare la versione precedente. Lo stesso fa il browser con i file CSS e JavaScript.

## Cause più frequenti

- **Cache di PrestaShop** non svuotata dopo una modifica a tema, moduli o file.
- **Template Smarty** impostati per non essere mai ricompilati.
- **CCC (Combina, Comprimi e Cache)** attivo: CSS e JavaScript vengono uniti in file che non si rigenerano subito.
- **Cache del browser, dell'hosting o di Cloudflare.**

## Come risolverlo

1. **Svuota la cache** da **Parametri Avanzati → Prestazioni**, pulsante **Svuota la cache** in alto a destra.
2. **Svuotala via FTP** se il back office non si apre: cancella il contenuto di `var/cache/` (1.7 e successive), oppure di `cache/smarty/compile/` e `cache/smarty/cache/` e il file `cache/class_index.php` (1.6). Cancella il contenuto, non le cartelle.
3. **Durante i lavori sul tema**, in **Prestazioni** imposta la ricompilazione dei template sull'opzione che li ricompila quando i file cambiano, e disattiva temporaneamente le opzioni CCC. Riattivale a lavori finiti: rendono il negozio più veloce.
4. **Aggiorna il browser senza cache** (Ctrl+F5) o apri il negozio in una finestra anonima.
5. **Svuota la cache esterna** dell'hosting o di Cloudflare, se presente.
