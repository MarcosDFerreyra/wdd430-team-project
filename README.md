# CashTrail

CashTrail is a simple expense tracker. Users log what they spend, organize it into their own categories, and see a monthly summary of where their money goes.

**Live site:** https://wdd430-team-project-pi.vercel.app/

## Team

- Marcos Daniel Ferreyra

## Features

- **Authentication** with Clerk (sign up, log in, log out). Each user only sees their own data.
- **Home:** an intro page for visitors, and a dashboard for signed-in users with totals (total spent, entries, categories) and the most recent expenses.
- **Expenses:** create, edit, and delete expenses with amount, date (no future dates), and an optional category.
- **Categories:** create, edit, and delete categories. Names must be unique per user. Deleting a category keeps its expenses as "No category".
- **Summary:** pick a month to see the total spent, the number of entries, a donut chart (top 5 categories plus "Other"), and the amount per category.
- **Error handling:** custom error and not-found pages.
- **Responsive layout:** sidebar on desktop, top navigation and compact expense cards on mobile.

## Tech stack

- Next.js 16 (App Router, Server Components, Server Actions, Cache Components)
- TypeScript and Tailwind CSS
- Clerk for authentication
- Supabase (PostgreSQL) with the `postgres` package
- Zod for form validation
- Recharts for the summary chart
- Vercel for deployment

## Setup

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   DATABASE_URL=your_postgres_connection_string
   ```

   With Supabase, use the transaction pooler connection string (port 6543).

3. Create the tables in your database:

   ```sql
   CREATE TABLE categories (
       id SERIAL PRIMARY KEY,
       user_id TEXT NOT NULL,
       name TEXT NOT NULL,
       UNIQUE (user_id, name)
   );

   CREATE TABLE expenses (
       id SERIAL PRIMARY KEY,
       user_id TEXT NOT NULL,
       category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
       amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
       date DATE NOT NULL
   );
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000.

## Deployment

The app is deployed on Vercel. To deploy your own copy:

1. Import the repository in Vercel.
2. Add the same three environment variables from `.env.local` in the project settings.
3. Deploy. Every merge into `main` triggers a new deployment.

## API

All routes are `GET`, require a signed-in user, and only return that user's data. Requests without a session are blocked by `proxy.ts`.

| Route | Description |
| --- | --- |
| `/api/categories` | All categories of the user |
| `/api/categories/[id]` | One category. Returns 400 if the id is not a number and 404 if it is not found |
| `/api/expenses` | All expenses of the user, newest first, with the category name |
| `/api/expenses/[id]` | One expense. Returns 400 if the id is not a number and 404 if it is not found |
| `/api/summary?month=YYYY-MM` | Total spent and number of entries per category for that month. Returns 400 if the month is missing|

The Summary page uses `/api/summary` from a client component to switch months without reloading the page. Create, update, and delete operations use Server Actions.

## Known issues and opportunities

- Deleting an expense or a category has no confirmation step.
- Amounts and dates are always shown in Argentine format (`es-AR`), and there is only one currency.
- The expense list has no pagination, search, or filters.
- Ideas for later: monthly budgets per category, recurring expenses, CSV export, and a chart on the Home dashboard.
