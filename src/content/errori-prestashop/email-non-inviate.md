---
title: "PrestaShop non invia le email"
seoTitle: "PrestaShop non invia le email: configurare SMTP"
description: "Conferme d'ordine, recupero password e notifiche PrestaShop non arrivano? Come configurare SMTP, SPF e DKIM e fare un invio di prova."
group: "Back office"
order: 9
summary: "Conferme d'ordine, notifiche e recupero password non arrivano o finiscono nello spam. La soluzione stabile è inviare tramite SMTP."
variants:
  - "PrestaShop email conferma ordine non arriva"
  - "PrestaShop SMTP non funziona"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
updated: 2026-11-23
---

## Cosa significa

Per impostazione predefinita PrestaShop invia le email con la funzione di posta del server. Molti hosting la limitano, e i servizi di posta considerano poco affidabili i messaggi inviati così. Il risultato: i clienti non ricevono la conferma d'ordine e il negozio non sembra serio.

## Cause più frequenti

- **Funzione di posta del server** disattivata o limitata dall'hosting.
- **Parametri SMTP errati**: server, porta, cifratura o password.
- **Porta SMTP in uscita bloccata** dall'hosting.
- **Record SPF, DKIM e DMARC** del dominio assenti.
- **Mittente** di un dominio diverso da quello della casella usata.

## Come risolverlo

1. **Configura SMTP** in **Parametri Avanzati → E-mail**: scegli di impostare i tuoi parametri SMTP e inserisci i dati della casella di posta del dominio, ad esempio `info@tuonegozio.it`: server, utente (l'indirizzo completo), password, cifratura e porta. Le combinazioni più comuni sono **SSL con porta 465** oppure **TLS con porta 587**.
2. **Fai un invio di prova** dalla stessa pagina: se fallisce, PrestaShop mostra il motivo.
3. **Usa come mittente** lo stesso indirizzo della casella SMTP, in **Parametri Negozio → Contatti**.
4. **Configura SPF, DKIM e DMARC** nei DNS del dominio, con i valori indicati dal servizio di posta.
5. **Chiedi all'hosting** se la porta SMTP in uscita è bloccata: alcuni consentono solo il loro server di posta.
6. **Controlla gli invii** in **Parametri Avanzati → E-mail**: con il registro attivo, ogni email inviata compare nell'elenco.
