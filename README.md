# Company Dashboard

## What's Inside

- Responsive layout that flips between table and card views depending on the viewport.
- Client-side filtering, sorting, and pagination that feels instant even with a chunky dataset.
- Thoughtful loading, empty, and error states so you can demo the full user experience.
- A mocked data layer that pulls from `src/data/companies.json`, keeping real APIs out of harm’s way.
- A custom `useCompanies` hook so components can stay focused on rendering.
- Table interactions powered by TanStack React Table sitting on top of Material UI components.

## Getting Started

You only need Node and npm (or your favorite package manager). The usual flow:

```bash
npm install        # grab dependencies
npm run dev        # boot Vite at http://localhost:5173
npm run lint       # optional, but keeps things tidy
npm run build      # create the production bundle
```

Data always loads from `src/data/companies.json`, so you can tweak that file and refresh to see the changes.

## Project Map

```
src/
  api/                 mock service + fetch helpers
  components/          reusable UI pieces
    filters/           searching and filter controls
    layout/            layout wrappers and page scaffolding
  hooks/               custom hooks like useCompanies
  pages/               route-level screens (CompanyDashboard lives here)
  utils/               formatters and other helpers
```

