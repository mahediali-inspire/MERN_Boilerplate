# Project_name

Full-stack boilerplate. Express 5 + MongoDB server, React 19 + Vite + Tailwind client.
Two APIs on one server: **admin** (panel, JWT + permissions) and **app** (mobile/public).

## Quick start

Needs Node 20+ and a running MongoDB.

```bash
npm run install:all
cp server/.env.example server/.env     # fill JWT_ACCESS_SECRET and SUPER_ADMIN_PASSWORD
cp client/.env.example client/.env
npm run seed                           # creates the first admin
npm run dev                            # server :5000, client :5173
```

Sign in at http://localhost:5173 with the seeded admin.

## Structure

```
Project_name/
├─ scripts/            dev.mjs (runs both), build.mjs
├─ server/
│  ├─ tests/
│  ├─ storage/         uploaded files (git-ignored)
│  └─ src/
│     ├─ server.js     boot: db > listen
│     ├─ app.js        middleware order, routes, errors
│     ├─ api/
│     │  ├─ admin/     routes/  controllers/  validators/  index.js   -> /api/v1
│     │  └─ app/       routes/  controllers/  validators/  index.js   -> /api/v1/app
│     ├─ config/       env.js (only file that reads process.env), db.js, permissions.js
│     ├─ constants/  middleware/  models/  services/  utils/
│     ├─ jobs/         cron jobs
│     ├─ scripts/      seed and backfill scripts
│     └─ templates/    email templates
└─ client/
   └─ src/
      ├─ main.jsx
      ├─ app/          App, routes, providers/, layouts/
      ├─ api/          axios.js + <feature>.api.js
      ├─ components/   ui/ shared/ layouts/ guards/ feedback/
      ├─ pages/        <feature>/<Feature>.jsx + components/
      ├─ hooks/  context/  config/  lib/  utils/  i18n/  styles/  assets/
```

**One feature = one file per layer, same name:**
`Thing.js` (model) · `thing.service.js` · `thing.validator.js` · `thing.controller.js` · `thing.routes.js` · `thing.api.js` · `Thing.jsx`.
The `thing` feature is a working example. Copy it.

## Adding a feature (e.g. `order`)

Server
1. `models/Order.js`
2. `services/order.service.js` (business rules)
3. `api/admin/validators/order.validator.js` (Zod)
4. `api/admin/controllers/order.controller.js` (read `req.validated`, answer via `adminResponse`)
5. `api/admin/routes/order.routes.js`, then `router.use("/order", ...)` in `api/admin/index.js`
6. Add `order.read`, `order.create`... to `config/permissions.js`

Client
1. `api/order.api.js`
2. `pages/order/Order.jsx` + `components/OrderForm.jsx`, `OrderTable.jsx`
3. Route in `app/routes.jsx` behind `PermissionRoute`
4. Entry in `components/layouts/Sidebar.jsx`
5. Strings in `i18n/locales/en.json`

## Conventions

- First line of every file: a comment saying what it is for.
- Route order: `authenticate > authorize > (upload) > validate > asyncHandler(controller)`.
- Controllers read `req.validated`, never `req.body`.
- Fixed routes (`/reorder`) are declared before `/:id`.
- Soft delete (`isDeleted`) with partial unique indexes.
- Permissions are `module.action` strings, enforced on the server; `<Can>` only hides buttons.
- Env vars are read only in `server/src/config/env.js`, which fails at boot if one is missing.
- Client: data via `useLoadQuery`, errors via `getApiErrorMessage`, toasts via `lib/toast.js`, text via `t()`.

## Scripts (root)

| Command | What it does |
|---|---|
| `npm run install:all` | Installs server and client |
| `npm run dev` | Server and client together |
| `npm run build` | Builds the client to `client/dist` |
| `npm run start` | Starts the server (production) |
| `npm run seed` | Creates the first admin |
| `npm test` | Server tests |

## Using this as a template

Click **Use this template** on GitHub (if enabled), or clone and run:

```bash
git clone <this-repo> my-project && cd my-project && rm -rf .git && git init
```

Then rename `project-name` in the three `package.json` files, the `<title>` in `client/index.html`, the sidebar title, and `MONGO_URI` in `server/.env`.
