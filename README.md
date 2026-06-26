# 🍽️ Dish Management Dashboard

A full stack web application to manage and display dish information with real-time updates.

## Tech Stack

**Backend:** NestJS · PostgreSQL · TypeORM · WebSocket (Socket.io)  
**Frontend:** React · TypeScript · Axios · Socket.io-client

---

## Features

- ✅ View all dishes with images and publish status
- ✅ Toggle published/unpublished status via dashboard
- ✅ REST API with GET and PATCH endpoints
- ✅ Real-time updates via WebSocket — dashboard auto-updates when database changes directly
- ✅ Database seeded automatically on server start

---

## Project Structure

```
dish-manager/          → NestJS Backend (main branch)
dish-frontend/         → React Frontend (frontend branch)
```

---

## Backend Setup

```bash
git clone https://github.com/Mamta653/dish-manager.git
cd dish-manager
npm install
```

Create a `.env` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=
DB_NAME=dish_manager
```

Create the database:
```bash
psql -U postgres
CREATE DATABASE dish_manager;
\q
```

Run the server:
```bash
npm run start:dev
```

Server runs on `http://localhost:3000`

---

## Frontend Setup

```bash
git clone -b frontend https://github.com/Mamta653/dish-manager.git dish-frontend
cd dish-frontend
npm install
npm start
```

Frontend runs on `http://localhost:3001`

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/dishes` | Fetch all dishes |
| PATCH | `/dishes/:id/toggle` | Toggle isPublished status |

---

## WebSocket

- Event: `dishUpdated`
- Triggered whenever a dish's published status changes
- Frontend listens and updates UI automatically without page refresh

---

## Database Schema

| Field | Type | Description |
|-------|------|-------------|
| dishId | string | Primary key |
| dishName | string | Name of dish |
| imageUrl | string | Image URL |
| isPublished | boolean | Visibility status |

---

## Seed Data

5 dishes are automatically seeded on server start:
- Jeera Rice
- Paneer Tikka
- Rabdi
- Chicken Biryani
- Alfredo Pasta

---

Built by Mamta Yadav
