# Smart Sales – Next.js (Admin & Salesman)

Standalone Next.js app for **Admin Panel** and **Salesman Panel**, converted from the original HTML files. **Reference: Cosmonyx (COSMONYX-FE-001)** — no changes are made to the Cosmonyx repo.

## Structure (destructured from `sales` folder)

- **Admin panel** – from `sales/admin panel.html` → `/admin-panel`
- **Salesman panel** – from `sales/salesman-panel.html` → `/salesman-panel`

## Run

```bash
npm install
npm run dev
```

- App: http://localhost:3001
- Admin: http://localhost:3001/admin-panel
- Salesman: http://localhost:3001/salesman-panel

## Tech

- Next.js 15, React 18, TypeScript
- Styles in `app/globals.css` (shared variables and layout from original HTML)
- Components: `components/sales/AdminPanel.tsx`, `components/sales/SalesmanPanel.tsx`

Expand section content (Analytics, Orders, Products, Shops, etc.) from the original HTML files as needed.
