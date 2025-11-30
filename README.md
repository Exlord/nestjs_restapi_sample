# NestJS Evaluations API (Prisma)

Features:
- User registration & login (JWT)
- CRUD for Evaluation
- Pagination on GET /evaluations
- Role management (admin/user)
- Swagger / OpenAPI docs at /api/docs
- Dockerfile included
- Prisma + SQLite by default
- Unit tests with Jest (mocked Prisma)

Quick start:
1. copy `.env.example` to `.env` and adjust DATABASE_URL & JWT_SECRET
2. npm install
3. npx prisma generate
4. npx prisma migrate dev --name init
5. npm run start:dev

Run tests:
- npm test
