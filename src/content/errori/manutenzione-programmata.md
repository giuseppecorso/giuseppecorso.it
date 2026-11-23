---
title: "Momentaneamente non disponibile per manutenzione programmata"
seoTitle: "WordPress bloccato in manutenzione programmata: come sbloccarlo"
description: "Dopo un aggiornamento WordPress resta su «Momentaneamente non disponibile per manutenzione programmata. Ricontrolla tra un minuto»? Come sbloccarlo."
group: "Sito non raggiungibile"
order: 6
summary: "Un aggiornamento si è interrotto e il file .maintenance è rimasto nella cartella del sito. Eliminandolo il sito torna online."
variants:
  - "Brevemente non disponibile per manutenzione programmata"
  - "Briefly unavailable for scheduled maintenance. Check back in a minute"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
  - label: "Kinsta, sito bloccato in manutenzione"
    url: "https://kinsta.com/it/blog/momentaneamente-non-disponibile-per-manutenzione/"
updated: 2026-11-23
---

## Cosa significa

Durante un aggiornamento di WordPress, dei plugin o dei temi, WordPress crea un file chiamato `.maintenance` nella cartella principale del sito e mostra questo messaggio ai visitatori. A fine aggiornamento il file viene eliminato. Se l'aggiornamento si interrompe, il file resta e il sito sembra bloccato.

## Cause più frequenti

- Pagina chiusa o connessione persa durante un aggiornamento.
- Tempo massimo di esecuzione o memoria PHP esauriti a metà aggiornamento.
- Molti aggiornamenti avviati insieme.

## Come risolverlo

1. **Aspetta qualche minuto e ricarica.** WordPress ignora un file `.maintenance` più vecchio di dieci minuti, quindi il sito può tornare da solo.
2. **Elimina il file `.maintenance`.** Collegati via FTP o con il file manager dell'hosting alla cartella principale, quella che contiene `wp-config.php`. Il nome inizia con un punto: se non lo vedi, attiva la visualizzazione dei file nascosti.
3. **Verifica l'aggiornamento.** Entra nel pannello e controlla in **Bacheca → Aggiornamenti**: un plugin aggiornato a metà può essere danneggiato. Ripeti l'aggiornamento oppure reinstalla il plugin.
4. **Se dopo l'eliminazione compare un errore diverso**, ad esempio un [errore critico](/errori-wordpress/errore-critico/), il plugin interessato è rimasto incompleto: disattivalo rinominando la sua cartella in `wp-content/plugins`.

Per evitarlo, aggiorna un componente alla volta e fai prima una copia di sicurezza.
