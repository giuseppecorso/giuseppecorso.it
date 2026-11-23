---
title: "Negozio PrestaShop bloccato in manutenzione"
seoTitle: "Negozio PrestaShop bloccato in manutenzione: come riaprirlo"
description: "Il negozio PrestaShop resta in manutenzione, magari dopo un aggiornamento? Come riaprirlo dal back office o dal database."
group: "Negozio non raggiungibile"
order: 5
summary: "I clienti vedono la pagina di manutenzione anche se il negozio dovrebbe essere aperto. Si riapre da Parametri Negozio o dal database."
variants:
  - "PrestaShop modalità manutenzione"
  - "We are currently updating our shop"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
updated: 2026-11-23
---

## Cosa significa

PrestaShop può chiudere temporaneamente il negozio ai clienti, mostrando una pagina di manutenzione, e lasciarlo visibile solo agli indirizzi IP autorizzati. È utile durante i lavori, ma a volte il negozio resta chiuso per errore, oppure appare aperto a chi lo gestisce e chiuso ai clienti.

## Cause più frequenti

- **Manutenzione attivata** dal modulo di aggiornamento e non disattivata perché l'aggiornamento si è interrotto.
- **Manutenzione attivata a mano** e dimenticata: chi lo gestisce non se ne accorge perché il proprio IP è nell'elenco autorizzato.
- **Cache** che continua a servire la pagina di manutenzione.

## Come risolverlo

1. **Dal back office**: in **Parametri Negozio → Generale**, scheda **Manutenzione**, attiva «Abilita negozio» e salva.
2. **Controlla gli IP autorizzati** nella stessa scheda: il tuo indirizzo vede il negozio aperto anche in manutenzione. Per vedere quello che vedono i clienti, apri il negozio da smartphone con la rete mobile.
3. **Dal database**, se il back office non si apre: in phpMyAdmin, nella tabella `ps_configuration`, imposta a `1` il valore di `PS_SHOP_ENABLE`.
4. **Svuota la cache** da **Parametri Avanzati → Prestazioni → Svuota la cache**, oppure cancellando il contenuto di `var/cache/` (1.7 e successive). Svuota anche la cache dell'hosting o di Cloudflare, se presente.
5. **Se la manutenzione è rimasta dopo un aggiornamento**, verifica che l'aggiornamento sia completo prima di riaprire: vedi [errori dopo un aggiornamento](/errori-prestashop/errori-dopo-aggiornamento/).
