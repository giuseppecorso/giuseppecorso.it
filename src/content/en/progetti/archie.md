---
title: Archie — football statistics
order: 2
summary: A platform that collects data from dozens of football competitions and analyzes it with statistical models, with an AI assistant that answers questions.
problem: Football data is plentiful and scattered across many sources; getting reliable insight from it takes automated collection, honestly validated models and rules that prevent "cheating" with data from the future.
tech: [Python, FastAPI, SQLAlchemy, Alembic, SQLite, Angular, Claude API, Docker, pytest, GitHub Actions]
links:
  - { label: Live app, url: 'https://archie.giuseppecorso.it' }
  - { label: Code, url: 'https://github.com/giuseppecorso/archie' }
note: AI-assisted project, built to my specifications.
---

- FastAPI backend with scheduled data updates: history since 2005 for 10 leagues and 33 tracked competitions.
- Walk-forward validation: every model is tested only on matches played after the data it was built on.
- "Ask Archie" assistant built on the Claude API, with a cost log and a monthly spending cap. The numbers are computed by the code, never by the AI.
- Installable Angular frontend (PWA).
- More than 450 automated tests and continuous integration with GitHub Actions.
