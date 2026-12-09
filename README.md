# Products API (NestJS + Prisma + PostgreSQL)

Run it: install and start PostgreSQL, create a database (for example `nestjs_project`), then copy `.env.example` to `.env` and put your real connection string in `DATABASE_URL`.
Then run `npm install`, `npx prisma migrate dev`, `npx prisma db seed` and `npm run start:dev` (http://localhost:3000). Data is stored in PostgreSQL and survives restarts.
Lint, test, format: `npm run lint`, `npm test`, `npm run format`. Requests to replay: `requests.http`.

| Route | What it does |
| --- | --- |
| `GET /products` | List all. Optional filters: `?category=jeans&inStock=true&minPrice=1000&maxPrice=5000` (all combinable) |
| `GET /products/category/:category` | List one category (unknown category gives `[]`) |
| `GET /products/:id` | One product (404 if missing, 400 if the id is not a number) |
| `POST /products` | Create from a JSON body, replies 201 (400 if a field is missing or invalid) |
| `PATCH /products/:id` | Update only the fields sent (404 if missing) |
| `DELETE /products/:id` | Remove, replies 204 (404 if missing) |

## Authentication

Auth is handled by Better Auth (email + password, cookie sessions) under `/api/auth/*`.

| Route | Access |
|---|---|
| `POST /api/auth/sign-up/email` | public |
| `POST /api/auth/sign-in/email` | public |
| `POST /api/auth/sign-out` | logged in |
| `GET /me` | logged in |
| `GET /products`, `/products/:id`, `/products/category/:category` | public |
| `POST`, `PATCH`, `DELETE /products` | admin only |

New users get the `customer` role. Promote an admin by setting `role = 'admin'` on the user row.
Setup: add `BETTER_AUTH_SECRET` (`npx auth@latest secret`) and `BETTER_AUTH_URL` to `.env`, then run `npx prisma migrate dev`.

## Notes

- Layout: controller = routes only, service = all data logic (through `PrismaService`), `PrismaModule` = the database connection.
- Prisma config lives in `prisma7.config.ts`; the schema is `prisma/schema.prisma`; the generated client goes to `src/generated/prisma` (git-ignored, rebuilt by `npx prisma generate`).
- Route order: `GET /products/category/:category` is declared before `GET /products/:id`, because `:id` matches any single path segment and would swallow same-depth fixed routes declared after it.