# CSE343 Lab 10 - Deployment (Docker + Railway + GitHub Actions)

The Course API from Lab 9, packed in a Docker image, deployed on Railway with MongoDB, and tested by GitHub Actions on every push. Bonus: a small React page that shows the courses.

## Project structure
```
CSE343-Labs/
├── .github/workflows/ci.yml    GitHub Actions: npm ci, npm test, docker build
└── Lab10-Deployment/
    ├── server/                 the backend
    │   ├── app.js              builds the Express app and exports it
    │   ├── server.js           connects to MongoDB and starts the app
    │   ├── app.test.js         Jest test for GET /api/health
    │   ├── test-api.js         calls every endpoint with sample data
    │   ├── routes/, models/    same as Lab 9
    │   ├── Dockerfile          the recipe for the image
    │   ├── .dockerignore       files that are not copied into the image
    │   ├── compose.yaml        runs the API and MongoDB together
    │   └── .env.example        template for the environment variables
    └── client/                 the React frontend (bonus)
```

## Environment variables
| Variable | Service | Meaning |
|---|---|---|
| `PORT` | both | the port to listen on (Railway sets it, default 5000 for the API) |
| `MONGO_URI` | server | MongoDB connection string |
| `CLIENT_URL` | server | the frontend URL allowed by CORS (not set = every origin) |
| `VITE_API_URL` | client | the backend URL, written into the code at build time |

## Run (inside `server/`)
| How | Command |
|---|---|
| Without Docker | `npm install` then `npm start` (needs `.env`) |
| Docker | `docker build -t course-api .` then `docker run --env-file .env -p 5000:5000 course-api` |
| Docker Compose (API + MongoDB) | `docker compose up --build` |

Then open http://localhost:5000/api/health. The answer is `{"status":"ok"}`.

## Test
- `npm test`: the health test (this is what CI runs)
- `npm run test:api`: every endpoint, while the server is running

## Railway settings
| Service | Root Directory | Variables |
|---|---|---|
| server | `/Lab10-Deployment/server` | `MONGO_URI=${{MongoDB.MONGO_URL}}`, `CLIENT_URL` |
| MongoDB | - | created by Railway |
| client | `/Lab10-Deployment/client` | `VITE_API_URL` |

**Wait for CI** is on, so Railway deploys only when the GitHub Actions run is green.
