# CRM Full-Stack

CRM complet pour gérer les clients, prospects, entreprises, opportunités commerciales, tâches et notes.

## Stack prévue

- Frontend : React, Vite, Tailwind CSS
- Backend : Node.js, Express
- Base de données : PostgreSQL
- ORM : Prisma
- Authentification : JWT
- API : REST
- Déploiement futur : Docker

## Structure du projet

```txt
crm-fullstack/
├─ backend/               # API Express, Prisma, JWT
├─ frontend/              # React, Vite, Tailwind
├─ docker-compose.yml
├─ package.json
├─ README.md
└─ .gitignore
```

## Fonctionnalites

- Authentification avec rôles `ADMIN` et `SALES`
- Dashboard CRM
- Gestion des contacts
- Gestion des entreprises
- Gestion des opportunités commerciales
- Gestion des tâches
- Gestion des notes

## Backend

Principaux dossiers :

```txt
backend/
├─ prisma/
│  ├─ schema.prisma
│  └─ seed.js
└─ src/
   ├─ config/
   ├─ controllers/
   ├─ middlewares/
   ├─ routes/
   ├─ utils/
   ├─ validators/
   ├─ app.js
   └─ server.js
```

Routes REST :

```txt
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
POST   /api/auth/logout

GET    /api/dashboard/stats

GET    /api/contacts
GET    /api/contacts/:id
POST   /api/contacts
PUT    /api/contacts/:id
DELETE /api/contacts/:id

GET    /api/companies
GET    /api/companies/:id
POST   /api/companies
PUT    /api/companies/:id
DELETE /api/companies/:id

GET    /api/opportunities
GET    /api/opportunities/:id
POST   /api/opportunities
PUT    /api/opportunities/:id
DELETE /api/opportunities/:id

GET    /api/tasks
GET    /api/tasks/:id
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id

GET    /api/notes
GET    /api/notes/:id
POST   /api/notes
PUT    /api/notes/:id
DELETE /api/notes/:id
```

## Frontend

Pages incluses :

- Connexion
- Inscription
- Dashboard
- Contacts
- Entreprises
- Opportunites
- Taches
- Notes

## Variables d'environnement

Copier les exemples :

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Backend :

```txt
NODE_ENV=development
PORT=5000
DATABASE_URL="postgresql://crm_user:crm_password@127.0.0.1:5433/crm_db?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
JWT_EXPIRES_IN="7d"
CLIENT_URL="http://localhost:5173"
```

Frontend :

```txt
VITE_API_URL=http://localhost:5000/api
```

## Lancement

Installer les dependances :

```bash
cd backend
npm install

cd ../frontend
npm install
```

Démarrer PostgreSQL :

```bash
docker compose up -d postgres
```

Préparer Prisma :

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

Démarrer le backend :

```bash
cd backend
npm run dev
```

Démarrer le frontend :

```bash
cd frontend
npm run dev
```

Comptes de test après seed :

```txt
admin@crm.local / Password123!
sales@crm.local / Password123!
```

## Docker

La base PostgreSQL est prête pour le développement :

```bash
docker compose up -d postgres
```

Le `docker-compose.yml` contient aussi des services `backend` et `frontend` pour un deploiement futur. Avant production, remplacer `JWT_SECRET`, adapter les URLs publiques, et ajouter une etape de migration Prisma au pipeline.
