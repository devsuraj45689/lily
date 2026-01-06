# How to Work in This App

This document explains **how to work inside this Next.js App Router–based application**. It is intended for developers joining the project or contributors working on features, fixes, or refactors.

---

## 1. Tech Stack Overview

* **Framework**: Next.js (App Router)
* **Language**: TypeScript
* **UI**: React + Tailwind CSS
* **State Management**: Zustand / Redux Toolkit (feature-scoped)
* **API Layer**: Server Actions + API Routes + Axios/Fetch wrapper
* **Styling/Theming**: Token-based theme system
* **i18n**: next-intl
* **Linting & Formatting**: ESLint + Prettier

---

## 2. Project Structure

```
app/
 ├─ (public)/            # Public routes (landing, auth, marketing)
 ├─ (protected)/         # Authenticated routes
 ├─ api/                 # Route handlers
 ├─ layout.tsx           # Root layout
 └─ page.tsx             # Entry page

src/
 ├─ components/          # Shared UI components
 ├─ features/            # Feature-based modules
 │   ├─ auth/
 │   ├─ dashboard/
 │   └─ chat/
 ├─ services/            # API & external services
 ├─ store/               # Global state setup
 ├─ theme/               # Design tokens & themes
 ├─ i18n/                # Translations
 ├─ hooks/               # Reusable hooks
 ├─ utils/               # Helper utilities
 └─ config/              # App configuration
```

**Rule:** Feature logic must live inside `features/`, not in `components/`.

---

## 3. Feature Development Workflow

When adding a new feature:

1. Create a folder under `src/features/<feature-name>`
2. Structure it like this:

```
<feature-name>/
 ├─ components/   # Feature-specific UI
 ├─ hooks/        # Feature hooks
 ├─ store.ts      # Local state (if required)
 ├─ service.ts    # API calls
 └─ index.ts
```

3. Export only what is required via `index.ts`
4. Pages should only **compose features**, not contain logic

---

## 4. UI vs Logic Separation

* **UI Components**: Stateless, presentational
* **Logic**: Hooks (`useFeatureX`) or feature services
* **State**: Stored per feature unless truly global

✅ Good:

* `useChatMessages()` handles data
* `<ChatWindow />` renders UI

❌ Avoid:

* API calls inside components
* Large state inside pages

---

## 5. State Management Rules

* Use **local state** first
* Use **feature-level store** second
* Use **global store** only for:

  * Auth
  * User preferences
  * Theme
  * Language

State should be colocated with the feature that owns it.

---

## 6. API & Data Fetching

* Prefer **Server Actions** for mutations
* Use **Route Handlers** for public APIs
* Use `services/` for client-side API abstraction

Example:

```
features/chat/service.ts
```

All API errors must be normalized before reaching UI.

---

## 7. Theming & Styling

* Use design tokens from `src/theme`
* No hardcoded colors in components
* Support light/dark themes by default

```
text-primary
bg-surface
border-muted
```

---

## 8. Internationalization (i18n)

* No hardcoded text in UI
* Use translation keys only

```
useTranslations('chat')
```

Translations live in `src/i18n/locales/`.

---

## 9. Performance Guidelines

* Use `use client` **only when required**
* Memoize heavy components
* Avoid unnecessary re-renders
* Paginate or virtualize large lists

---

## 10. Code Quality Rules

* TypeScript strict mode
* No `any`
* Reusable logic must be abstracted
* Small, focused commits

---

## 11. Common Do & Don’t

### Do

* Follow feature-first structure
* Keep components dumb
* Write reusable hooks

### Don’t

* Mix UI and business logic
* Add global state unnecessarily
* Hardcode configs or strings

---

## 12. Final Notes

This app is designed for **scalability, performance, and long-term maintainability**. Every change should:

* Reduce coupling
* Improve clarity
* Respect existing architecture

If in doubt, follow the **feature-first + separation-of-concerns** principle.
