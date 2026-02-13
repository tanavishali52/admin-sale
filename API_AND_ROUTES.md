# API (RTK Query) & Page Routes

## Page routes

| Route | Description |
|-------|-------------|
| `/` | Home – links to Admin and Salesman panels |
| `/admin-panel` | Redirects to `/admin-panel/dashboard` |
| `/admin-panel/[section]` | Admin section (see Admin sections below) |
| `/salesman-panel` | Redirects to `/salesman-panel/dashboard` |
| `/salesman-panel/[section]` | Salesman section (see Salesman sections below) |

### Admin panel sections

| Section route | Description |
|---------------|-------------|
| `/admin-panel/dashboard` | Dashboard (stats, period filter) |
| `/admin-panel/analytics` | Analytics (profit/loss, sales chart) |
| `/admin-panel/products` | Product management |
| `/admin-panel/orders` | Order management |
| `/admin-panel/shops` | Shops management |
| `/admin-panel/salesman` | Salesman management |
| `/admin-panel/invoice` | Invoice system (link to orders) |
| `/admin-panel/accounts` | Accounts & finance (transactions) |
| `/admin-panel/reports` | Reports |
| `/admin-panel/history` | Activity history |
| `/admin-panel/settings` | System settings |

### Salesman panel sections

| Section route | Description |
|---------------|-------------|
| `/salesman-panel/dashboard` | Dashboard (stats, quick actions) |
| `/salesman-panel/customers` | Customers list & search |
| `/salesman-panel/create-order` | Create new order (customer → products → submit) |
| `/salesman-panel/orders` | Order history (filters, search, detail modal) |
| `/salesman-panel/products` | Products & stock |
| `/salesman-panel/shops` | Shops list & add shop |
| `/salesman-panel/reports` | Sales reports (daily/weekly/monthly) |

## API base URL

Set in `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend.com/api
```

If unset, RTK Query uses `/api` (same origin). Use Next.js API routes under `app/api/` to proxy or mock.

## RTK Query endpoints

All hooks are in `store/api/`. Import from `@/store/api` or the specific file.

### Auth (`authApi`)

- `useLoginMutation()` – `POST /auth/login` (admin)
- `useLoginSalesmanMutation()` – `POST /auth/salesman/login`
- `useLogoutMutation()` – `POST /auth/logout`
- `useGetMeQuery()` – `GET /auth/me`

After login, set the token in Redux so it’s sent on every request:

```ts
import { useLoginMutation } from "@/store/api";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials } from "@/store/slices/authSlice";

const [login, { data }] = useLoginMutation();
const dispatch = useAppDispatch();
// after successful login:
dispatch(setCredentials({ token: data.token, user: data.user }));
```

### Orders (`ordersApi`)

- `useGetOrdersQuery(params?)` – `GET /orders`
- `useGetOrderByIdQuery(id)` – `GET /orders/:id`
- `useCreateOrderMutation()` – `POST /orders`
- `useUpdateOrderStatusMutation()` – `PATCH /orders/:id/status`

### Customers (`customersApi`)

- `useGetCustomersQuery(params?)` – `GET /customers`
- `useCreateCustomerMutation()` – `POST /customers`

### Products (`productsApi`)

- `useGetProductsQuery(params?)` – `GET /products`
- `useGetProductByIdQuery(id)` – `GET /products/:id`
- `useCreateProductMutation()` – `POST /products`
- `useUpdateProductMutation()` – `PATCH /products/:id`
- `useDeleteProductMutation()` – `DELETE /products/:id`

### Shops (`shopsApi`)

- `useGetShopsQuery(params?)` – `GET /shops`
- `useCreateShopMutation()` – `POST /shops`

### Dashboard (`dashboardApi`)

- `useGetDashboardStatsQuery(params?)` – `GET /dashboard/stats`

## Store & hooks

- **Store:** `@/store` – `store`, `RootState`, `AppDispatch`
- **Typed hooks:** `@/store/hooks` – `useAppDispatch`, `useAppSelector`, `useAppStore`
- **Auth slice:** `@/store/slices/authSlice` – `setCredentials`, `clearCredentials`

## Next.js API routes (optional)

To mock or proxy, add routes under `app/api/`, e.g.:

- `app/api/auth/login/route.ts`
- `app/api/orders/route.ts`

Then set `NEXT_PUBLIC_API_BASE_URL=` (empty) or leave unset so the app calls `/api/...`.
