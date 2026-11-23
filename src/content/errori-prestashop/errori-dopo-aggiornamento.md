---
title: "Errori dopo l'aggiornamento di PrestaShop o di un modulo"
seoTitle: "Errori dopo l'aggiornamento di PrestaShop: cosa fare"
description: "Dopo l'aggiornamento di PrestaShop, di PHP o di un modulo il negozio non funziona? Compatibilità, override, cache e ripristino."
group: "Catalogo e ordini"
order: 15
summary: "Dopo un aggiornamento il negozio mostra errori o pagine rotte. Di solito un modulo, il tema o la versione di PHP non sono compatibili."
variants:
  - "PrestaShop aggiornamento fallito"
  - "PrestaShop errore dopo aggiornamento PHP"
sources:
  - label: "PrestaShop, requisiti di sistema"
    url: "https://devdocs.prestashop-project.org/9/basics/installation/system-requirements/"
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
updated: 2026-11-23
---

## Cosa significa

Un aggiornamento cambia il codice di PrestaShop, di un modulo o la versione di PHP sul server. Tutto ciò che si appoggiava al codice precedente, come moduli, override e tema personalizzato, può smettere di funzionare. Spesso il problema non è l'aggiornamento in sé, ma un componente rimasto indietro.

## Versioni di PHP supportate

Secondo la documentazione ufficiale:

| PrestaShop | PHP supportato | Consigliato |
|---|---|---|
| 1.6.1 | da 5.2 a 7.1 | 7.1 |
| 1.7.8 | da 7.1 a 7.4 | 7.4 |
| 8.0 - 8.2 | da 7.2 a 8.1 | 8.1 |
| 9.0 | da 8.1 a 8.4 | 8.4 |
| 9.1 | da 8.1 a 8.5 | 8.5 |

Se l'hosting aggiorna PHP oltre la versione supportata, il negozio si rompe anche senza aver toccato PrestaShop.

## Come risolverlo

1. **Attiva la modalità debug** per vedere l'errore reale (vedi [errore 500](/errori-prestashop/errore-500-pagina-bianca/)).
2. **Controlla la versione di PHP** nel pannello dell'hosting e confrontala con la tabella: se è oltre il supportato, riportala a una versione compatibile.
3. **Disattiva moduli e override non nativi** da **Parametri Avanzati → Prestazioni** («Disabilita i moduli non PrestaShop» e «Disabilita tutti gli override»). Se il negozio torna a funzionare, riattivali uno alla volta.
4. **Svuota la cache** da **Prestazioni** o cancellando il contenuto di `var/cache/`.
5. **Aggiorna i moduli** a versioni compatibili, partendo da quelli indicati nel messaggio di errore.
6. **Ripristina la copia di sicurezza** fatta prima dell'aggiornamento se il negozio non torna operativo in tempi brevi: è il motivo per cui va sempre fatta.

Per i prossimi aggiornamenti: copia di sicurezza completa, prova su una copia del negozio e moduli aggiornati prima del passaggio di versione.
