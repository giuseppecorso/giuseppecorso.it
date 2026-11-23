---
title: "Impostazioni o traduzioni PrestaShop che non si salvano"
seoTitle: "PrestaShop non salva impostazioni: max_input_vars"
description: "Traduzioni, permessi o combinazioni PrestaShop non si salvano? Spesso è il limite max_input_vars di PHP: come aumentarlo."
group: "Back office"
order: 10
summary: "Premi Salva, ma una parte delle modifiche si perde. Spesso il modulo contiene più campi di quanti PHP ne accetti."
variants:
  - "max_input_vars PrestaShop"
  - "your PHP configuration limits the maximum number of fields to post in a form"
sources:
  - label: "cdmon, errori PrestaShop più comuni"
    url: "https://helpdesk.cdmon.com/portal/en/kb/articles/how-to-resolve-the-most-common-prestashop-errors"
  - label: "SupportHost, errore 404 su PrestaShop"
    url: "https://supporthost.com/it/errore-404-prestashop/"
updated: 2026-11-23
---

## Cosa significa

PHP accetta un numero massimo di campi per ogni modulo inviato, definito dall'impostazione `max_input_vars`, spesso pari a 1000. Alcune pagine di PrestaShop ne contengono molti di più: traduzioni, permessi dei profili, combinazioni dei prodotti, configurazioni di moduli complessi. I campi oltre il limite vengono scartati senza errori, quindi le modifiche sembrano salvate a metà. A volte PrestaShop mostra un avviso che indica il limite attuale e quello necessario.

## Cause più frequenti

- **`max_input_vars` basso**, valore predefinito di molti hosting.
- **`post_max_size`** insufficiente per moduli molto grandi.
- **Firewall dell'hosting** (ad esempio ModSecurity) che blocca richieste molto lunghe.

## Come risolverlo

1. **Aumenta il limite** dal pannello dell'hosting, nella configurazione di PHP, oppure in un file `php.ini` o `.user.ini` se l'hosting lo consente:

   ```ini
   max_input_vars = 10000
   post_max_size = 64M
   ```

2. **Verifica il valore attivo** in **Parametri Avanzati → Informazioni**, o con un file `phpinfo()` temporaneo da cancellare subito dopo.
3. **Ripeti la modifica** che non era stata salvata.
4. **Se l'errore persiste**, chiedi all'hosting di controllare il registro del firewall durante il salvataggio.
