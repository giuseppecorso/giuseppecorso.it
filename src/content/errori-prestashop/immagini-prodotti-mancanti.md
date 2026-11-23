---
title: "Immagini dei prodotti mancanti o non visualizzate"
seoTitle: "Immagini prodotti PrestaShop non visibili: soluzioni"
description: "Le immagini dei prodotti PrestaShop non si vedono o compaiono deformate? Come rigenerare le miniature e controllare file e permessi."
group: "Catalogo e ordini"
order: 14
summary: "Al posto delle foto compaiono riquadri vuoti o immagini sbagliate, spesso dopo un trasloco o un cambio di tema. Si rigenerano le miniature."
variants:
  - "PrestaShop rigenerare miniature"
  - "PrestaShop immagini prodotto non caricate"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
updated: 2026-11-23
---

## Cosa significa

Per ogni foto caricata PrestaShop crea diverse versioni ridotte, le miniature, una per ogni formato usato dal tema: elenco, pagina prodotto, carrello. Se le miniature mancano o non corrispondono ai formati del tema, il negozio mostra riquadri vuoti o immagini deformate.

## Cause più frequenti

- **Trasloco del negozio** senza copiare tutta la cartella `img/`.
- **Cambio di tema** con formati di immagine diversi da quelli del tema precedente.
- **Permessi** errati sulla cartella `img/`.
- **URL semplificati** e file `.htaccess` non aggiornati: anche gli indirizzi delle immagini usano regole di riscrittura.
- **Importazione** con immagini da URL non raggiungibili.

## Come risolverlo

1. **Apri l'indirizzo di un'immagine** mancante (tasto destro, apri in una nuova scheda): un errore 404 indica un file mancante o un problema di riscrittura, un 403 un problema di permessi.
2. **Rigenera le miniature** in **Design → Impostazioni immagine**, in fondo alla pagina. Con migliaia di prodotti l'operazione è lunga: puoi procedere per tipo di immagine.
3. **Controlla i formati**: nella stessa pagina devono esistere i formati richiesti dal tema attivo.
4. **Rigenera `.htaccess`** salvando le impostazioni in **Parametri Negozio → Traffico & SEO**.
5. **Controlla i permessi** della cartella `img/` e delle sue sottocartelle: `755` per le cartelle, `644` per i file.
6. **Dopo un trasloco**, verifica che la cartella `img/p/` sia stata copiata per intero: contiene le foto originali dei prodotti.
