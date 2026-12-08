# Tehtävä 5B - Security

Tämän sovelluksen tarkoitus on toimia medianjakopalvelun palvelimena. Tässä osiossa sovellukseen on lisätty salasanojen turvallinen hajautus (`bcryptjs`) sekä Express-web-sovelluksen yleisiä tietoturvaparannuksia.

## Mitkä osiot sait tehtyä

Sain tehtyä osiot 1-3.

## Toteutetut tietoturvaparannukset

1. Salasanojen hajautus (`bcryptjs`):
2. HTTP-tietoturvaotsakkeet (`helmet`):
3. Pyyntömäärien rajoittaminen (`express-rate-limit`):
4. Syötteiden validointi ja sanitointi (`express-validator`):
5. SQL-injektion korjaaminen (`media-model.js`):
6. Tiedostolatausten suodatus, payload-rajoitukset ja CORS (`upload.js` & `index.js`):
7. Keskitetty virheenkäsittely (`error-handlers.js`):

## Mahdolliset ongelmat

Olemassa olevilla testikäyttäjillä kirjautuminen ei enää onnistunut suoraan `bcrypt.compare`-muutoksen jälkeen, koska tietokannassa aiemmin olleet testisalasanat oli tallennettu selkokielisinä. Ongelma ratkesi rekisteröimällä uudet testikäyttäjät päivitetyn `POST /api/users` -reitin kautta.

## Kuvakaappaukset sovelluksen toiminnasta

## User registration & password hashing

### 1. Register new user (password hashed with bcrypt)

HTTP request:

![Register new user](screenshots/register-user1.png)

Response:

![Register new user](screenshots/register-user2.png)

Database (hashed password in `Users` table):

![Database hashed password](screenshots/db-hashed-password.png)

---

## Authentication routes

### 2. Post login (with hashed password)

HTTP request:

![Post login hashed](screenshots/login-hashed1.png)

Response:

![Post login hashed](screenshots/login-hashed2.png)

### 3. Post login (wrong password - unauthorized)

HTTP request:

![Post login unauthorized](screenshots/login-unauthorized1.png)

Response:

![Post login unauthorized](screenshots/login-unauthorized2.png)

---

## Security enhancements (Validation & Rate limiting)

### 4. Register user with invalid input (400 Bad Request)

HTTP request:

![Validation error](screenshots/validation-error1.png)

Response:

![Validation error](screenshots/validation-error2.png)

### 5. Rate limiting on login route (429 Too Many Requests)

HTTP request:

![Rate limit](screenshots/rate-limit1.png)

Response:

![Rate limit](screenshots/rate-limit2.png)
