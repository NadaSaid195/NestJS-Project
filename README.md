# Products API (NestJS + Express, in-memory data)

Run it: `npm install`, then `npm run start:dev` (watch mode, http://localhost:3000). Data resets on every restart.
Lint, test, format: `npm run lint`, `npm test`, `npm run format`. Requests to replay: `requests.http` (VS Code REST Client).

| Route | What it does |
| --- | --- |
| `GET /products` | List all. Optional filters: `?category=jeans&inStock=true&minPrice=1000&maxPrice=5000` (all combinable) |
| `GET /products/category/:category` | List one category (unknown category gives `[]`) |
| `GET /products/:id` | One product (404 if missing, 400 if id is not a number) |
| `POST /products` | Create from a JSON body, replies 201 (400 if a field is missing or wrong type) |
| `PATCH /products/:id` | Update only the fields sent |
| `DELETE /products/:id` | Remove, replies 204 (404 if missing) |

## Notes

- Route order: Nest registers routes top to bottom and the first match wins. `:id` matches ANY single path segment, so a fixed path with the same depth (for example `GET /products/featured`) declared after `GET /products/:id` is swallowed by it and fails with a 400 from `ParseIntPipe`. Put specific paths first, parameterized ones after.
- `/products/category/:category` has two segments, so `:id` (one segment) never matches it either way. It is still declared first, which keeps it safe if someone adds same-depth routes later.
- Controller = routes only. Service = all data logic, no HTTP types (only `NotFoundException`).
