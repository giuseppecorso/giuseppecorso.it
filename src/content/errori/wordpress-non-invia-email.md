---
title: "WordPress non invia le email"
seoTitle: "WordPress non invia email (moduli, ordini, password): soluzioni"
description: "Le email di WordPress non arrivano: moduli di contatto, ordini WooCommerce, recupero password? Perché succede e come risolvere con SMTP, SPF e DKIM."
group: "Accesso e pannello"
order: 19
summary: "Moduli di contatto, ordini e recupero password non arrivano, o finiscono nello spam. La soluzione stabile è inviare tramite SMTP."
variants:
  - "Modulo di contatto WordPress non invia"
  - "WooCommerce non invia email ordini"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

Per impostazione predefinita WordPress invia le email tramite la funzione `mail()` di PHP, direttamente dal server del sito. Molti hosting la limitano o la disattivano, e i servizi di posta considerano poco affidabili i messaggi inviati così: le email non partono o finiscono nello spam. Non compare nessun errore, quindi il problema si scopre quando un cliente segnala di non aver ricevuto nulla.

## Cause più frequenti

- **Funzione `mail()` disattivata o limitata** dall'hosting.
- **Mittente non coerente**, ad esempio `wordpress@tuosito.it` o un indirizzo Gmail usato come mittente dal server del sito.
- **Record SPF, DKIM e DMARC** del dominio assenti o incompleti.
- **Indirizzo del destinatario** errato nelle impostazioni del modulo.

## Come risolverlo

1. **Verifica le impostazioni**: indirizzo dell'amministratore in **Impostazioni → Generali**, destinatari nel plugin del modulo o in **WooCommerce → Impostazioni → Email**.
2. **Invia tramite SMTP.** Con un plugin SMTP, WordPress si collega a una casella di posta reale del tuo dominio, con nome utente e password, invece di usare `mail()`. È la soluzione più stabile.
3. **Usa un mittente del tuo dominio**, lo stesso della casella SMTP, ad esempio `info@tuosito.it`.
4. **Configura SPF, DKIM e DMARC** nei DNS del dominio, con i valori indicati dal tuo servizio di posta: migliorano molto la consegna.
5. **Fai una prova** con la funzione di invio di test del plugin SMTP e controlla anche lo spam.

Per i negozi online conviene anche un registro delle email inviate, così puoi verificare se una conferma d'ordine è partita.
