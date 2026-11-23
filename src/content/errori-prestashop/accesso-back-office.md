---
title: "Non riesco ad accedere al back office PrestaShop"
seoTitle: "Accesso al back office PrestaShop non riuscito: soluzioni"
description: "Password dimenticata, indirizzo del pannello sconosciuto o login che si ricarica? Come rientrare nel back office PrestaShop."
group: "Back office"
order: 7
summary: "Non trovi l'indirizzo del pannello, la password non viene accettata o il login si ricarica. Ci sono soluzioni per ognuno dei casi."
variants:
  - "PrestaShop password admin dimenticata"
  - "PrestaShop login back office non funziona"
sources:
  - label: "Theory7, i 15 problemi PrestaShop più comuni"
    url: "https://www.theory7.net/support/en-us/prestashop/the-15-most-common-prestashop-problems-and-solutions"
updated: 2026-11-23
---

## Cosa significa

Per sicurezza PrestaShop rinomina la cartella del back office con un nome casuale e cifra le password degli amministratori. Se perdi l'indirizzo o la password, o se il browser non conserva la sessione, non riesci a entrare.

## Cause più frequenti

- **Indirizzo del back office dimenticato**: la cartella ha un nome come `admin123abc`.
- **Password dimenticata** e email di recupero che non arriva.
- **Cookie** bloccati o vecchi, oppure dominio del negozio diverso da quello usato.
- **SSL configurato in modo errato** (vedi [troppi reindirizzamenti](/errori-prestashop/troppi-reindirizzamenti-ssl/)).

## Come risolverlo

1. **Trova l'indirizzo**: via FTP, nella cartella principale del negozio, cerca la cartella il cui nome inizia con `admin`. L'indirizzo del pannello è il tuo dominio seguito da quel nome.
2. **Usa «Password dimenticata?»** nella pagina di accesso. Se l'email non arriva, vedi [email non inviate](/errori-prestashop/email-non-inviate/).
3. **Cancella i cookie** del negozio o prova in una finestra anonima.
4. **Reimposta la password dal database**, nella tabella `ps_employee`, campo `passwd`, sulla riga del tuo indirizzo email:
   - **1.7, 8 e 9**: le password usano bcrypt. Genera l'hash con PHP, ad esempio `php -r "echo password_hash('NuovaPassword', PASSWORD_BCRYPT);"`, e incollalo nel campo.
   - **1.6**: la password è l'MD5 della chiave `_COOKIE_KEY_`, presente in `config/settings.inc.php`, seguita dalla nuova password.
5. **Accedi e cambia subito la password** dal tuo profilo, così PrestaShop la salva nel formato standard.

Modifiche al database richiedono attenzione: fai prima una copia di sicurezza.
