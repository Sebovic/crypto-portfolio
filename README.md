# Crypto Portfolio

A web application for tracking cryptocurrencies stored in different wallets.

Authors: Sebastian Schwartz, Richard Rosko

- `frontend`: Angular application
- `backend`: REST server in Java (Spring Boot) with an H2 database

## Requirements

- Java (JDK) 21 or newer
- Node.js 24.15 or newer
- npm

You do not need to install Maven or a database. The `mvnw` script downloads Maven on the first run, so an internet connection is required.

## Start the REST server (first terminal)

Linux or macOS:

```bash
cd backend
./mvnw spring-boot:run
```

Windows (PowerShell):

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The server runs on `http://localhost:8080`.

| Endpoint | Description |
|---|---|
| `GET /coins` | list of coins |
| `POST /coins` | add a coin |
| `GET /wallets` | list of wallets |

Data is stored in `backend/data`. Sample data is created on the first run. To reset it, stop the server and delete the `backend/data` folder.

## Start the application (second terminal)

```bash
cd frontend
npm install
npm start
```

The application runs on `http://localhost:4200`.
