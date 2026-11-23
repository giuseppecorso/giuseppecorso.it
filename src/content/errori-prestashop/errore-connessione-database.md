---
title: "Link to database cannot be established"
seoTitle: "PrestaShop «Link to database cannot be established»"
description: "PrestaShop non si collega al database? Dove trovare le credenziali nelle versioni 1.6, 1.7, 8 e 9 e come verificarle passo per passo."
group: "Negozio non raggiungibile"
order: 2
summary: "PrestaShop non riesce a collegarsi al database: credenziali errate dopo un trasloco, password cambiata o server del database fermo."
variants:
  - "Errore di connessione al database PrestaShop"
  - "SQLSTATE[HY000] [1045] Access denied for user"
sources:
  - label: "PrestaShop, requisiti di sistema"
    url: "https://devdocs.prestashop-project.org/9/basics/installation/system-requirements/"
updated: 2026-11-23
---

## Cosa significa

Prodotti, ordini, clienti e impostazioni sono salvati nel database. Se PrestaShop non riesce a collegarsi, il negozio e il back office si fermano con questo messaggio. Il testo che segue, ad esempio `Access denied` o `Connection refused`, indica il motivo.

## Cause più frequenti

- **Trasloco del negozio** su un nuovo hosting, con nome del database, utente o indirizzo diversi.
- **Password del database cambiata** dal pannello dell'hosting senza aggiornare PrestaShop.
- **Server del database fermo o sovraccarico.**
- **Prefisso delle tabelle** diverso da quello configurato.

## Dove sono le credenziali

| Versione | File | Valori |
|---|---|---|
| 1.7, 8 e 9 | `app/config/parameters.php` | `database_host`, `database_name`, `database_user`, `database_password`, `database_prefix` |
| 1.6 | `config/settings.inc.php` | `_DB_SERVER_`, `_DB_NAME_`, `_DB_USER_`, `_DB_PASSWD_`, `_DB_PREFIX_` |

## Come risolverlo

1. **Interpreta il messaggio.** `Access denied` indica utente o password errati; `Unknown database` un nome sbagliato; `Connection refused` o `No such file` un indirizzo errato o un server fermo.
2. **Confronta le credenziali** del file con quelle indicate nel pannello dell'hosting, nella sezione dei database. L'indirizzo non è sempre `localhost`.
3. **Controlla il prefisso**: in phpMyAdmin le tabelle devono iniziare con il prefisso configurato, di solito `ps_`.
4. **Reimposta la password** dell'utente del database dal pannello dell'hosting e aggiornala nel file.
5. **Svuota la cache** cancellando il contenuto di `var/cache/` (1.7 e successive): alcune versioni conservano lì una copia della configurazione.
6. **Contatta l'hosting** se le credenziali sono corrette e il server non risponde.
