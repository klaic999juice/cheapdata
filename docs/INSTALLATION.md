# Installation Guide

## Prerequisites

- Node.js 16+ or Docker
- PostgreSQL 12+ (if running locally)
- Git

## Option 1: Docker (Recommended)

### Quick Start

1. Clone the repository
```bash
git clone https://github.com/klaic999juice/cheapdata.git
cd cheapdata
```

2. Start the services
```bash
docker-compose up --build
```

3. Access the application
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Database: localhost:5432

### Services

- **Frontend**: React application on port 3000
- **Backend**: Node.js API on port 5000
- **Database**: PostgreSQL on port 5432

### Stopping Services

```bash
docker-compose down
```

### Database Setup (Docker)

The database is automatically initialized. To apply migrations:

```bash
docker-compose exec backend npm run migrate
```

---

## Option 2: Local Development

### Backend Setup

1. Install dependencies
```bash
cd backend
npm install
```

2. Create environment file
```bash
cp .env.example .env
```

3. Edit `.env` with your database credentials
```
DATABASE_URL=postgresql://user:password@localhost:5432/cheapdata
```

4. Set up PostgreSQL database
```bash
createdb cheapdata
psql cheapdata < ../database/schema.sql
```

5. Start the backend
```bash
npm run dev
```

Backend will be available at `http://localhost:5000`

### Frontend Setup

1. Install dependencies
```bash
cd frontend
npm install
```

2. Create environment file
```bash
cp .env.example .env
```

3. Start the frontend
```bash
npm start
```

Frontend will be available at `http://localhost:3000`

---

## Database Setup (Local)

### Create Database

```bash
psql -U postgres
CREATE DATABASE cheapdata;
\c cheapdata
\i ../database/schema.sql
```

### Run Migrations

```bash
npm run migrate
```

### Reset Database

```bash
psql -U postgres
DROP DATABASE cheapdata;
CREATE DATABASE cheapdata;
\c cheapdata
\i ../database/schema.sql
```

---

## Verification

### Check Backend Health

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "CheapData API is running"
}
```

### Test Frontend

Open http://localhost:3000 in your browser

---

## Troubleshooting

### Port Already in Use

**Port 5000 (Backend):**
```bash
lsof -i :5000
kill -9 <PID>
```

**Port 3000 (Frontend):**
```bash
lsof -i :3000
kill -9 <PID>
```

**Port 5432 (Database):**
```bash
lsof -i :5432
kill -9 <PID>
```

### Database Connection Issues

1. Check PostgreSQL is running
```bash
psql -U postgres -c "SELECT version();"
```

2. Verify DATABASE_URL in .env
```
postgresql://username:password@localhost:5432/cheapdata
```

3. Check database exists
```bash
psql -U postgres -l | grep cheapdata
```

### Docker Issues

1. Remove dangling containers
```bash
docker-compose down -v
docker system prune
```

2. Rebuild images
```bash
docker-compose up --build
```

3. View logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

---

## Next Steps

1. [Read the API Documentation](./API.md)
2. [Upload your first dataset](../README.md#usage)
3. [Create visualizations](./API.md#visualizations)
4. [Contribute to the project](../CONTRIBUTING.md)

For more help, open an issue on GitHub!
