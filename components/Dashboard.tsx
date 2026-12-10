import { Suspense } from "react";
import ExpensesCard from "@/components/ExpenseCard";
import { getRecentExpenses, getTotals } from "@/lib/db";
import { requireLogin } from "@/lib/userLogin";
import TotalsCard from "@/components/TotalsCard";

import Link from "next/link";

async function RecentExpenses() {
  const userId = await requireLogin();
  const expenses = await getRecentExpenses(userId, 7);
  if (expenses.length === 0) {
    return <p className="text-zinc-600">No expenses yet. Add your first one with New Entry.</p>;
  }
  return (
    <div className="flex flex-col gap-3">
      {expenses.map((expense) => (
        <ExpensesCard key={expense.id} id={expense.id} category_id={expense.category_id} amount={expense.amount} date={expense.date} category_name={expense.category_name} />
      ))}
    </div>
  );
}

async function Totals() {
  const userId = await requireLogin();
  const totals = await getTotals(userId);
  const expenses = Number(totals.total_entries);
  const categories = Number(totals.total_categories);
  const amount = Number(totals.total_spent);
  return <TotalsCard expenses={expenses} categories={categories} amount={amount} />
}

export default function Dashboard() {
  return (
    <>
      <div className="mb-10 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold sm:text-4xl tracking-tight text-zinc-900">Welcome back</h1>
        <Link href={"/expenses/new"} className="shrink-0 whitespace-nowrap rounded-lg bg-zinc-800 px-4 py-2 text-base text-zinc-50 transition-colors hover:bg-zinc-700">New Entry
        </Link>
      </div>

      <section className="mb-10">
        <Suspense fallback={<p>Loading totals...</p>}>
          <Totals />
        </Suspense>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-medium text-zinc-600">Recent entries</h2>
        <Suspense fallback={<p>Loading entries...</p>}>
          <RecentExpenses />
        </Suspense>
      </section>
    </>
  );
}
