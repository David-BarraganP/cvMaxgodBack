## Vulnerabilidades conocidas

- uuid <11.1.1 (GHSA-w5hq-g745-h8pq), traída por sequelize@6.37.8.
  Severidad: moderate. No explotable en este proyecto: no se usa
  uuid v3/v5/v6 con buffer propio. Revisar al actualizar Sequelize.