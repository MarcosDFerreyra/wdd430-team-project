import { Suspense } from "react";
import ExpensesCard from "@/components/ExpenseCard";
import { getRecentExpenses, getTotals } from "@/lib/db";
import { requireLogin } from "@/lib/userLogin";
import TotalsCard from "@/components/TotalsCard";

import Link from "next/link";

async function RecentExpenses() {
  const userId = await requireLogin();
  const expenses = await getRecentExpenses(userId, 4 );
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
  const  totals = await getTotals(userId);
  const expenses = Number(totals.total_entries);
  const categories = Number(totals.total_categories);
  const amount = Number(totals.total_spent);
  return <TotalsCard expenses={expenses} categories={categories} amount={amount} />
}

export default function Dashboard() {
  return (
    <>
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Welcome back</h1>
        <Link href={"/expenses/new"} className="rounded-lg bg-zinc-800 px-4 py-2 text-base text-zinc-50 transition-colors hover:bg-zinc-700">New Entry
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-8">
        {/* Espacio reservado para el gráfico */}
        <div className="flex min-h-[420px] items-center justify-center rounded-xl border-2 border-dashed border-violet-200 bg-white/50 text-base text-zinc-400">
          Chart coming soon
        </div>

        <div className="flex flex-col gap-8">
          <section>
            <h2 className="mb-3 text-lg font-medium text-zinc-600">Recent entries</h2>
            <Suspense fallback={<p>Loading entries...</p>}>
              <RecentExpenses />
            </Suspense>
          </section>

          <section>
            <Suspense fallback={<p>Loading totals...</p>}>
              <Totals />
            </Suspense>
          </section>
        </div>
      </div>
    </>
  );
}