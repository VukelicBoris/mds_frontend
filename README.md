# MDS Frontend

A Vue 3 + TypeScript single-page application built with Vite.  
The app displays a list of users with filtering, searching, sorting, and pagination.

The UI is responsive:

- **Desktop / tablet**: table view (PrimeVue DataTable)
- **Mobile**: card-based layout

All filters and pagination state are synchronized with the URL query parameters.

---

## Tech Stack

- **Vue 3** (Composition API)
- **Vite**
- **TypeScript**
- **PrimeVue** (DataTable, AutoComplete, Paginator, etc.)
- **Tailwind CSS** (layout, spacing, responsiveness)
- **Lodash debounce** (debounced search)

---

## Install Dependencies

This project uses a custom install command:

```sh
npm run install:all
```

---

## Run App

Run the app with this command:

```sh
npm run dev:all
```

---

## App Details

- Using router to display the UsersList page.
- UsersList page uses fetching functions defined in /api folder to fetch data.
- PrimeVue components are used to display the data.
- Added functionality to search, filter and sort data.
- Added functionality to delete users from list with confirmation dialog.

---

### NOTE: If you have issues using "concurrently" try running the regular "npm i" before the "install:all" and "dev:all" scripts
