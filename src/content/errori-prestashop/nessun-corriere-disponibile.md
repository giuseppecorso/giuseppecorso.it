---
title: "Nessun corriere disponibile al checkout PrestaShop"
seoTitle: "PrestaShop «nessun corriere disponibile» al checkout"
description: "Al checkout PrestaShop non compare nessun corriere e il cliente non può ordinare? Zone, fasce di peso e prezzo, gruppi e prodotti."
group: "Catalogo e ordini"
order: 12
summary: "Il cliente arriva al checkout ma non può scegliere la spedizione, quindi non può ordinare. Di solito mancano zone o fasce di peso."
variants:
  - "Nessun corriere disponibile per questo indirizzo"
  - "No carrier available PrestaShop"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
updated: 2026-11-23
---

## Cosa significa

Per ogni carrello PrestaShop cerca i corrieri che possono consegnare all'indirizzo del cliente, con il peso e l'importo di quel carrello. Se nessun corriere soddisfa tutte le condizioni, il checkout si blocca. È un problema serio: il cliente è pronto a pagare e se ne va.

## Cause più frequenti

- **Zona non coperta**: il paese o la provincia del cliente appartiene a una zona che nessun corriere serve.
- **Fasce di peso o di prezzo**: il carrello supera la fascia più alta e il corriere è impostato per disattivarsi oltre il limite.
- **Restrizioni del corriere**: limitato a certi gruppi di clienti o a certi negozi.
- **Restrizioni del prodotto**: nella scheda prodotto, sezione spedizione, sono selezionati solo alcuni corrieri.
- **Peso o dimensioni del prodotto** oltre i limiti del corriere.

## Come risolverlo

1. **Riproduci il problema** con un indirizzo e un carrello simili a quelli del cliente.
2. **Controlla le zone**: in **Internazionale → Località → Paesi** verifica a quale zona appartiene il paese, poi in **Spedizione → Corrieri** che il corriere la serva con un costo.
3. **Controlla le fasce**: nel corriere, verifica che le fasce di peso o di prezzo coprano anche i carrelli più grandi, e il comportamento previsto fuori fascia.
4. **Controlla gruppi e negozi** nel corriere, sezione delle restrizioni.
5. **Controlla i prodotti del carrello**: nella scheda di ognuno, sezione spedizione, nessun corriere selezionato significa «tutti».
6. **Verifica le restrizioni di pagamento**: se il corriere compare ma non c'è un metodo di pagamento, controlla in **Pagamento → Preferenze** le restrizioni per paese, gruppo e corriere.
