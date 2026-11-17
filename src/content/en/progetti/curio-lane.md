---
title: Curio Lane — full-stack e-commerce
order: 1
summary: A complete online store, from catalog to order, with a Spring Boot REST backend and an Angular frontend, running in production on a VPS.
problem: An e-commerce site has to manage products, price lists, customers and orders without selling stock it does not have, and it must keep a clean, secure line between what a customer and an administrator can do.
tech: [Java 21, Spring Boot, JPA/Hibernate, PostgreSQL, Angular, JWT, JUnit, Mockito, Docker, Nginx, GitHub Actions]
links:
  - { label: Live demo, url: 'https://curiolane.giuseppecorso.it' }
  - { label: Backend code, url: 'https://github.com/giuseppecorso/ecommerce-backend' }
  - { label: Frontend code, url: 'https://github.com/giuseppecorso/ecommerce-frontend' }
---

- Three-layer REST API (controller, service, repository) with hand-written DTOs and mappers, documented with Swagger.
- JWT authentication, BCrypt-hashed passwords, customer and administrator roles.
- Data model with products, categories, price lists, orders and order lines; purchase-price history and stock control.
- Tests with JUnit, Mockito and MockMvc, including access-denied cases (401/403).
- Deployed with Docker Compose (Angular, Spring Boot, PostgreSQL) behind Nginx, HTTPS with Let's Encrypt and continuous integration with GitHub Actions.
