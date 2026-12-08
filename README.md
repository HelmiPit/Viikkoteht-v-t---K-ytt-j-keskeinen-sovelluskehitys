# Tehtävä 6 - API Documentation

Tämän sovelluksen tarkoitus on toimia medianjakopalvelun palvelimena. Tässä tehtävässä api-rajapinnalle on luotu automaattisesti generoitu dokumentaatio ja se voidaan tarjoilla suoraan Express-sovelluksesta.

## Mitkä osiot sait tehtyä

Sain tehtyä kaikki osiot 1–2.

## Mahdolliset ongelmat

Edellisessä tehtävässä lisätty helmet()-middleware esti 'Content-Security-Policy' apidoc-dokumentaation sisäisten skriptien suorituksen selaimessa. Ongelma ratkesi määrittämällä 'helmet({ contentSecurityPolicy: false })' src/index.js tiedostossa.

---

## Kuvakaappaukset sovelluksen toiminnasta

### 1. Dokumentaation generointi

![Generate apidoc](screenshots/apidoc-generate.png)

### 2. API-dokumentaatio selaimessa

Yleisnäkymä:

![API docs overview](screenshots/apidoc-browser-overview.png)

Yksittäisen reitin tiedot ja esimerkkivastaus:

![API docs endpoint](screenshots/apidoc-browser-endpoint.png)

### 3. HTTP-pyyntö dokumentaatioreitille

HTTP request:

![GET docs request](screenshots/apidoc-http-request1.png)

Response:

![GET docs response](screenshots/apidoc-http-request2.png)
