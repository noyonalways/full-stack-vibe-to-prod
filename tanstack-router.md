Here’s a clean “TanStack Router mental handbook” based on everything we covered — structured so you can reuse it like a blueprint when starting a new project 🚀

---

# 🧭 1. Core Mental Model

TanStack Router is:

> A **nested layout tree**, not just a URL matcher.

Think:

```txt
Root → Layouts → Pages → Nested Pages
```

Every route can:

* render UI
* provide layout
* provide data (loader)
* control errors (404, guards)

---

# 🌳 2. Folder-Based Routing Basics

### Standard structure

```txt
routes/
├── __root.tsx
├── app.tsx
├── app.dashboard.tsx
├── app.settings.tsx
```

### Meaning

* `__root.tsx` → global provider shell
* `app.tsx` → layout route
* `app.*.tsx` → child pages

---

# 🧱 3. Route Groups (VERY IMPORTANT)

### Syntax

```txt
(marketing)/
(auth)/
```

### Rules

* DO NOT appear in URL
* Used for organization + layouts
* Share UI + logic per “domain”

---

# 🌐 4. Example Full Architecture

```txt
routes/
├── __root.tsx
│
├── (marketing)/
│   ├── route.tsx
│   ├── index.tsx      → /
│   ├── about.tsx      → /about
│   └── contact.tsx    → /contact
│
├── (auth)/
│   ├── route.tsx
│   ├── login.tsx      → /login
│   └── register.tsx   → /register
│
└── app/
    ├── route.tsx
    ├── index.tsx      → /app (redirect)
    ├── dashboard.tsx  → /app/dashboard
    └── settings.tsx   → /app/settings
```

---

# 🧩 5. Layout Strategy

## __root.tsx

Use ONLY for:

* router provider
* global error boundary
* `<Outlet />`

❌ DO NOT put header/footer here

---

## Marketing Layout `(marketing)/route.tsx`

* Header
* Footer
* Public pages

---

## Auth Layout `(auth)/route.tsx`

* centered layout
* no header/footer
* login/register shared UI

---

## App Layout `app/route.tsx`

* sidebar
* dashboard shell
* protected layout

---

# 🔀 6. Redirect `/app → /app/dashboard`

Inside:

```txt
app/index.tsx
```

Use:

```tsx
beforeLoad: () => {
  throw redirect({ to: '/app/dashboard' })
}
```

---

# 🚨 7. Not Found Pages (404)

## Global 404

Inside `__root.tsx`:

* fallback for everything

---

## Layout-specific 404

### App 404

```tsx
export const Route = createFileRoute('/app')({
  notFoundComponent: App404,
})
```

### Auth 404

```tsx
export const Route = createFileRoute('/(auth)')({
  notFoundComponent: Auth404,
})
```

### Marketing 404

Same pattern inside `(marketing)/route.tsx`

---

# 🧠 8. How 404 Resolution Works

Priority order:

```txt
Closest route notFoundComponent
→ Parent layout notFoundComponent
→ Root notFoundComponent
```

So each “world” can have its own error UX.

---

# 🔐 9. Auth Group Pages

```txt
(login, register)
```

Rules:

* grouped under `(auth)`
* no URL prefix `/auth`
* shared layout
* separate 404 possible

---

# 🧭 10. Key Design Principle

Think in **“app worlds”**

```txt
🌐 Marketing world
   → public, SEO, landing pages

🔐 Auth world
   → login/register, no distractions

📊 App world
   → dashboard, protected, sidebar
```

Each world has:

* layout
* pages
* error handling
* optional guards

---

# 🧱 11. Golden Rule

👉 NEVER put page-specific UI in `__root.tsx`

Instead:

* Root = infrastructure
* Route groups = layout domains
* Routes = actual pages

---

# ⚡ 12. Mental Shortcut for Setup

When starting a new project:

1. Create `__root.tsx` (empty shell)
2. Define route groups:

   * `(marketing)`
   * `(auth)`
   * `app`
3. Put layouts in each `route.tsx`
4. Add pages inside groups
5. Add:

   * redirect for `/app`
   * notFound per group

---
