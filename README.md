# My Tasks — To-Do List Application

A production-quality To-Do List application built with React, TypeScript, Vite, and TailwindCSS. Fully client-side with localStorage persistence.

---

## Features

- **Add tasks** with title, description, and priority label
- **Edit tasks** via a pre-filled inline form
- **Delete tasks** with a confirmation prompt
- **Toggle completion** with visual distinction for completed items
- **Persist tasks** automatically via localStorage
- **Filter tasks** — All / Active / Completed
- **Sort tasks** — Newest first, Oldest first, By priority
- **Search tasks** — real-time title and description search
- **Clear completed** tasks in one click
- **Form validation** — inline errors, disabled submit when invalid
- **Empty state** — contextual messages per filter/search
- **Responsive layout** — works on mobile and desktop
- **Dark mode** — respects system preference via `prefers-color-scheme`

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI rendering |
| TypeScript | Type safety |
| Vite | Dev server and bundler |
| TailwindCSS v4 | Utility-first styling |
| localStorage | Client-side persistence |

---

## Setup

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build


## Design Decisions

**No external state library** — The task list is a single array lifted into `App`. `useState` + `useMemo` is sufficient; Redux would be over-engineering for this scope.

**Custom `useLocalStorage` hook** — Encapsulates read/write logic, handles malformed JSON gracefully, and is generic enough to reuse for any serializable value.

**Validation in a utility file** — `validateTaskForm` is a pure function, easy to unit test and reuse across add and edit flows.

**Confirmation via `window.confirm`** — Keeps the codebase lean. A custom modal can replace it without touching any other component.

**Priority rank** — High → Medium → Low maps to 0 → 1 → 2 for deterministic sort ordering.

**Edit disabled on completed tasks** — Prevents editing a task that is already done; users must un-complete it first.

---

