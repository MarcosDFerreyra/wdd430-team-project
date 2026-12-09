import { Suspense } from "react";
import ExpensesCard from "@/components/ExpenseCard";
import { requireLogin } from "@/lib/userLogin";
import { getExpenses, getCategoryById } from "@/lib/db";
import Link from "next/link";

async function ExpensesList() {
    const userId = await requireLogin();
    const expenses = await getExpenses(userId);
    return (
        <div className="flex flex-col gap-3">
            <div className="grid grid-cols-3 gap-4 px-5 text-sm font-medium uppercase tracking-wide text-zinc-500">
                <span>Amount</span>
                <span className="justify-self-center">Category</span>
                <span className="flex justify-end gap-3"><span>Date</span><span className="w-8" aria-hidden="true"></span></span>
            </div>
            {expenses.map((expense) => (
                <ExpensesCard key={expense.id} id={expense.id} category_id={expense.category_id} amount={expense.amount} date={expense.date} category_name={expense.category_name} />
            ))}
        </div>
    );
}

export default function Expenses() {
    return (
        <>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-zinc-900">Expenses</h1>
                <Link href={"/expenses/new"} className="rounded-lg bg-zinc-800 px-4 py-2 text-base text-zinc-50 transition-colors hover:bg-zinc-700">New Expense
                </Link>
            </div>

            <Suspense fallback={<p>Connecting...</p>}>
                <ExpensesList />
            </Suspense>
        </>
    );
}