---
title: "Prodotti non visibili nel negozio PrestaShop"
seoTitle: "Prodotti non visibili su PrestaShop: cosa controllare"
description: "Il prodotto è nel catalogo ma non compare nel negozio PrestaShop? Stato, visibilità, categorie, gruppi di clienti, stock e cache."
group: "Catalogo e ordini"
order: 11
summary: "Il prodotto esiste nel back office ma i clienti non lo trovano. Di solito è un'impostazione di visibilità, categoria o stock."
variants:
  - "PrestaShop prodotto non appare"
  - "PrestaShop prodotti non visibili in categoria"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
updated: 2026-11-23
---

## Cosa significa

Perché un prodotto compaia nel negozio devono essere vere più condizioni insieme: prodotto attivo, visibile, collegato a una categoria attiva e accessibile ai clienti. Basta che una manchi e il prodotto sparisce, senza alcun messaggio di errore.

## Cosa controllare, in ordine

1. **Stato del prodotto**: in **Catalogo → Prodotti** deve essere attivo («Online» nella scheda prodotto dalla versione 1.7).
2. **Visibilità**: nelle opzioni del prodotto deve essere impostata su «Ovunque». Con «Solo catalogo» non compare nella ricerca, con «Solo ricerca» non compare nelle categorie.
3. **Categorie**: il prodotto deve essere associato ad almeno una categoria attiva, oltre a quella predefinita.
4. **Gruppi di clienti**: nella categoria, in **Catalogo → Categorie**, i gruppi Visitatore, Ospite e Cliente devono avere accesso. Se manca il gruppo Visitatore, chi non ha effettuato l'accesso non vede i prodotti.
5. **Disponibilità**: se il prodotto è esaurito e il negozio è impostato per nascondere i prodotti non disponibili, sparisce finché non torna in stock. Controlla le quantità e le impostazioni di **Parametri Negozio → Impostazioni Prodotti**.
6. **Multinegozio**: se usi più negozi, il prodotto deve essere associato al negozio giusto.
7. **Ricerca**: se il prodotto compare nelle categorie ma non nella ricerca, ricostruisci l'indice in **Parametri Negozio → Cerca**.
8. **Cache**: svuota la cache da **Parametri Avanzati → Prestazioni** (vedi [modifiche non visibili](/errori-prestashop/modifiche-non-visibili-cache/)).

Se i prodotti sono stati importati da un file, verifica anche che l'importazione abbia valorizzato stato e categorie: è la causa più frequente quando ne mancano molti insieme.
