---
title: "Token non valido nel back office PrestaShop"
seoTitle: "«Token non valido» nel back office PrestaShop: soluzioni"
description: "Il back office PrestaShop segnala un token non valido o ti riporta al login? Sessione, cookie, indirizzo IP e cache: come risolvere."
group: "Back office"
order: 6
summary: "PrestaShop non riconosce il codice di sicurezza della pagina. Succede con link salvati, sessioni scadute o connessioni che cambiano indirizzo IP."
variants:
  - "Invalid token"
  - "Invalid security token"
sources:
  - label: "Forum PrestaShop, token non valido con bilanciatore di carico"
    url: "https://www.prestashop.com/forums/topic/951381-invalid-token-on-back-office-with-load-balancer-1740"
updated: 2026-11-23
---

## Cosa significa

Ogni pagina del back office contiene nell'indirizzo un codice di sicurezza, il *token*, legato alla tua sessione. Se il codice manca o non corrisponde, PrestaShop blocca la pagina per proteggerti da operazioni non volute. A volte propone di proseguire comunque, a volte riporta alla pagina di accesso.

## Cause più frequenti

- **Link salvato nei preferiti** o copiato da un'altra sessione: il token era valido solo per quella.
- **Sessione scaduta** dopo un lungo periodo di inattività.
- **Indirizzo IP che cambia** durante la sessione, ad esempio con la rete mobile, una VPN o un bilanciatore di carico, mentre PrestaShop verifica l'IP del cookie.
- **Cache o proxy** che servono pagine del back office salvate in precedenza.
- **Un modulo** che crea link interni senza il token.

## Come risolverlo

1. **Apri la pagina dal menu** del back office invece che da un link salvato: il token viene rigenerato.
2. **Esci e rientra**, oppure cancella i cookie del negozio nel browser.
3. **Disattiva la verifica dell'IP del cookie** se la tua connessione cambia indirizzo: l'opzione si trova in **Parametri Avanzati → Amministrazione**.
4. **Escludi il back office dalla cache** di hosting, proxy o Cloudflare, e svuota la cache di PrestaShop.
5. **Se l'errore compare solo in una pagina di un modulo**, il problema è del modulo: aggiornalo o segnalalo allo sviluppatore.
