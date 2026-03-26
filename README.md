# PeopleBase — User Directory Dashboard

A production-quality user directory dashboard built with React + Vite.

## Stack
- **React 18** — UI
- **Vite** — Build tool
- **JSONPlaceholder** — API (`/users`)
- **DM Sans + Syne** — Typography (Google Fonts)

## Features
- 📋 Table view with Name, Email, Phone, Company
- 🔍 Live client-side search by name or email
- ↕️ Sort by Name or Company (asc/desc toggle)
- 👤 User detail page with full info (contact, address, company)
- 💀 Skeleton loading states
- 📱 Responsive design (mobile-friendly)
- 🎨 Premium dark UI with animated row entries

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Top nav with brand
│   ├── SearchBar.jsx    # Live search input
│   ├── SortControls.jsx # Name/Company sort toggle
│   ├── UserTable.jsx    # Main data table
│   └── UserCard.jsx     # Full user detail card
├── pages/
│   ├── Dashboard.jsx    # Table + controls page
│   └── UserDetails.jsx  # Individual user page
├── services/
│   └── api.js           # JSONPlaceholder fetchers
├── hooks/
│   └── useUsers.js      # useUsers / useUser hooks
├── utils/
│   ├── filter.js        # Client-side search filter
│   └── sort.js          # Sort by field + direction
└── styles/
    └── global.css       # All styles (CSS variables)
```
