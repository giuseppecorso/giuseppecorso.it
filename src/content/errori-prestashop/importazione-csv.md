---
title: "Importazione CSV PrestaShop che si blocca o fallisce"
seoTitle: "Importazione CSV PrestaShop bloccata: come risolvere"
description: "L'importazione CSV di prodotti in PrestaShop si ferma, dà errore o importa dati sbagliati? Codifica, separatori, limiti e immagini."
group: "Catalogo e ordini"
order: 13
summary: "L'importazione si ferma a metà, segnala errori o crea prodotti incompleti. Le cause sono il formato del file o i limiti del server."
variants:
  - "PrestaShop import prodotti CSV errore"
  - "PrestaShop importazione si blocca"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
  - label: "cdmon, errori PrestaShop più comuni"
    url: "https://helpdesk.cdmon.com/portal/en/kb/articles/how-to-resolve-the-most-common-prestashop-errors"
updated: 2026-11-23
---

## Cosa significa

L'importazione di **Parametri Avanzati → Importa** legge il file riga per riga e crea o aggiorna prodotti, combinazioni, categorie e immagini. Con cataloghi grandi è un'operazione pesante: basta un formato non previsto o un limite del server perché si interrompa o produca dati incompleti.

## Cause più frequenti

- **Codifica del file** diversa da UTF-8: lettere accentate rovinate o righe scartate.
- **Separatori** non coerenti con quelli indicati nell'importazione: campo e valori multipli.
- **Tempo massimo di esecuzione** o memoria PHP insufficienti per il numero di righe.
- **Immagini da URL** lente o non raggiungibili: ogni immagine viene scaricata e ridimensionata.
- **Colonne associate male** nella fase di abbinamento dei campi.

## Come risolverlo

1. **Salva il file in UTF-8** e usa lo stesso separatore indicato nell'importazione, di solito il punto e virgola per i campi e la virgola per i valori multipli.
2. **Prova con poche righe** prima del file completo: gli errori di formato emergono subito.
3. **Dividi i file grandi** in blocchi di qualche centinaio di righe.
4. **Aumenta i limiti PHP** dal pannello dell'hosting, ad esempio `max_execution_time = 600` e `memory_limit = 512M`.
5. **Importa le immagini a parte**, in un secondo passaggio, dopo i dati dei prodotti.
6. **Salva l'abbinamento dei campi** con un nome, per ripetere l'importazione sempre nello stesso modo.

Per cataloghi di migliaia di articoli aggiornati spesso dai listini dei fornitori, l'importazione manuale non è la strada giusta: conviene un'automazione che legge il listino e aggiorna prezzi e quantità a intervalli regolari.
