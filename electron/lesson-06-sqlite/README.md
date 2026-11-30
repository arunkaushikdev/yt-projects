# Electron Lesson 6: SQLite (a real database)

Lesson 6 of the **Desktop Apps with Electron** course by [Happy Learning HQ](https://www.youtube.com/@happylearninghq).

## Run it
```bash
cd electron/lesson-06-sqlite
npm install
npm run electron:dev   # development (Vite hot reload)
npm start              # production build
```
Electron 45 ships Node 24, so the built-in `node:sqlite` module is available. Nothing extra to install.

## Key ideas
- `electron/db.cjs` owns the database: migrations, prepared statements, transactions
- Migrations are a list. `PRAGMA user_version` remembers how many ran. Never edit an old one, add a new one at the end
- Prepared statements (`?`) keep user text out of the SQL, which stops SQL injection
- Only the main process opens the database. The page talks to it through the preload bridge
- On first start, an old `expenses.json` (Lessons 4 and 5) is imported once and renamed to `.bak`

## Challenge
Add a note field to the form, write migration v4 (a `paid` column), and show the note in the list.
