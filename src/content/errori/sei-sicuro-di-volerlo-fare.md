---
title: "Sei sicuro di volerlo fare?"
seoTitle: "«Sei sicuro di volerlo fare?» su WordPress: cosa significa"
description: "WordPress blocca un'operazione con «Sei sicuro di volerlo fare?» e un link per riprovare? Cos'è la verifica di sicurezza (nonce) e come risolvere."
group: "Accesso e pannello"
order: 16
summary: "WordPress non riesce a verificare che la richiesta venga davvero da te. Di solito la pagina era aperta da troppo tempo o un plugin la gestisce male."
variants:
  - "Sei sicuro di voler fare questo?"
  - "Are you sure you want to do this?"
sources:
  - label: "WPBeginner, «Sei sicuro di volerlo fare?»"
    url: "https://www.wpbeginner.com/it/wp-tutorials/how-to-fix-are-you-sure-you-want-to-do-this-error-in-wordpress/"
updated: 2026-11-23
---

## Cosa significa

Per proteggere il sito, ogni modulo del pannello contiene un codice di sicurezza temporaneo, chiamato *nonce*. Quando invii il modulo, WordPress controlla il codice: se è scaduto o mancante, blocca l'operazione e mostra questo messaggio. Il codice resta valido per un massimo di 24 ore.

## Cause più frequenti

- **Pagina del pannello rimasta aperta a lungo**, oppure sessione scaduta.
- **Cache** che salva pagine del pannello o moduli con un codice ormai scaduto.
- **Un plugin o un tema** che costruisce il modulo senza il codice o lo verifica in modo errato.
- **Caricamento di un file troppo grande**: i dati arrivano vuoti e il codice manca (vedi [Il link che hai seguito è scaduto](/errori-wordpress/link-scaduto/)).

## Come risolverlo

1. **Ricarica la pagina e ripeti l'operazione.** Se avevi lasciato il pannello aperto per ore, basta questo.
2. **Esci e rientra** nel pannello, poi riprova.
3. **Svuota la cache** del plugin di cache e del servizio di hosting, e verifica che le pagine di amministrazione siano escluse.
4. **Disattiva i plugin** uno alla volta, partendo da quello coinvolto nell'operazione: se l'errore sparisce, hai trovato il responsabile.
5. **Prova un tema predefinito** se l'errore riguarda le impostazioni del tema.
