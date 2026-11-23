---
title: "Fatal error: Maximum execution time of 30 seconds exceeded"
seoTitle: "«Maximum execution time exceeded» WordPress: come risolvere"
description: "WordPress si ferma con «Maximum execution time of 30 seconds exceeded»? Cosa significa e come aumentare max_execution_time o alleggerire l'operazione."
group: "Caricamenti e risorse"
order: 14
summary: "Un'operazione ha superato il tempo massimo concesso dal server. Succede con importazioni, aggiornamenti e backup pesanti."
variants:
  - "Tempo massimo di esecuzione superato"
  - "Maximum execution time exceeded"
sources:
  - label: "WordPress.org, errori comuni"
    url: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/"
updated: 2026-11-23
---

## Cosa significa

Per evitare che uno script blocchi il server, PHP interrompe le operazioni che durano più di un tempo massimo, spesso 30 secondi. Il messaggio indica il file in cui l'operazione è stata interrotta.

## Cause più frequenti

- **Importazioni** di prodotti, articoli o listini molto grandi.
- **Aggiornamenti** di plugin pesanti o di WordPress su hosting lenti.
- **Backup o ottimizzazioni** eseguiti dal pannello.
- **Un plugin** che si collega a un servizio esterno lento o non raggiungibile.

## Come risolverlo

1. **Aumenta il limite dal pannello dell'hosting**, nella configurazione di PHP, oppure in un file `php.ini` o `.user.ini`, se l'hosting lo consente:

   ```ini
   max_execution_time = 120
   ```

2. **Su server Apache con PHP come modulo** si può usare anche il file `.htaccess`, facendone prima una copia:

   ```apache
   php_value max_execution_time 120
   ```

   Se dopo la modifica compare un [errore 500](/errori-wordpress/errore-500-internal-server-error/), il server non supporta questa riga: rimuovila.
3. **Dividi le operazioni pesanti**: importa i prodotti a blocchi, aggiorna un plugin alla volta.
4. **Individua il plugin** indicato nel messaggio: se l'errore compare durante la normale navigazione, quel componente ha un problema e va aggiornato o sostituito.

Alzare il limite risolve il sintomo. Se un'operazione ordinaria richiede minuti, conviene capire perché.
