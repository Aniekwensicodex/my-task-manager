# My Task Manager

A lightweight task management app built with **React + TypeScript + Vite**, styled with **Tailwind CSS** and components from **shadcn/ui**. Add, filter, and complete tasks with a focus on clean UI and a smooth developer experience.

---

## 🚀 Features

- ✅ Create, edit, and delete tasks
- ✅ Mark tasks as complete / incomplete
- ✅ Filter tasks by status (All, Active, Completed)
- ✅ Task counts + progress stats
- 🧠 Persist tasks locally (browser storage)
- 🧪 Includes unit tests (Vitest) + end-to-end tests (Playwright)

---

## 🧩 Tech Stack

- **Framework:** React + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Component library:** shadcn/ui
- **State + utilities:** React hooks + localStorage utilities
- **Testing:** Vitest + Playwright

---

## 🛠️ Getting Started (Local Development)

### Prerequisites

- Node.js (>= 18)
- npm (>= 9) or pnpm

### Install & Run

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open http://localhost:5173 in your browser.

---

## ✅ Scripts

| Command | Description |
|--------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint checks |
| `npm run test` | Run unit tests with Vitest |
| `npm run test:e2e` | Run Playwright end-to-end tests |

---

## 🧱 Project Structure

```
src/
  components/        # UI components + shadcn/ui primitives
  hooks/             # Custom hooks (storage, mobile detection, toasts)
  lib/               # Utilities
  pages/             # Route entrypoints
  App.tsx            # Main app layout + routing
  main.tsx           # React entrypoint
```

---

## ✅ Testing

### Unit tests (Vitest)

```bash
npm run test
```

### End-to-end tests (Playwright)

```bash
npm run test:e2e
```

---

## Deployment

This project can be deployed to any static hosting provider (Vercel, Netlify, GitHub Pages, etc.).

```bash
npm run build
```

Then serve the generated `dist/` folder.

---

## 🧩 Contributing

1. Fork the repo
2. Create a branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m "feat: ..."`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a pull request

---

## 📄 License

This project is licensed under the MIT License. See `LICENSE` for details.
