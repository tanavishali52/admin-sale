# Sales App – Folder Structure (COSMONYX style)

```
sales-app/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout + ReduxProvider
│   ├── page.tsx            # Home (paths.home)
│   ├── admin-panel/
│   │   ├── page.tsx        # → redirect paths.admin.dashboard
│   │   └── [section]/page.tsx
│   └── salesman-panel/
│       ├── page.tsx        # → redirect paths.salesman.dashboard
│       └── [section]/page.tsx
├── components/
│   ├── providers/          # ReduxProvider
│   └── sales/              # AdminPanel, SalesmanPanel
├── constants/              # Single source for API paths
│   ├── api-endpoints.ts    # Used by RTK Query
│   └── index.ts
├── guards/                 # Route protection
│   ├── AuthGuard.tsx
│   └── index.ts
├── lib/                    # Data & helpers
│   ├── admin-data.ts
│   └── salesman-data.ts
├── store/                  # Redux + RTK Query
│   ├── api/                # baseApi, authApi, ordersApi, ...
│   ├── slices/             # authSlice
│   ├── hooks.ts            # useAppDispatch, useAppSelector
│   └── index.ts
├── path.ts                 # Central route paths (like COSMONYX path.ts)
├── config.ts               # API_URL, BASE_FE_URL (like COSMONYX config.ts)
├── API_AND_ROUTES.md
└── FOLDER_STRUCTURE.md
```

## Usage

- **Routes:** Import `paths` from `@/path` – never hardcode `/admin-panel/...`.
- **API URLs:** RTK endpoints use `apiEndpoints` from `@/constants`.
- **Config:** Use `config` from `@/config` for env (e.g. `config.API_URL`).
- **Guards:** Use `AuthGuard` from `@/guards` when you need to protect a route by auth.
