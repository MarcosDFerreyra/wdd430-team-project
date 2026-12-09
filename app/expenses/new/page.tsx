import { Suspense } from "react";
import ExpenseForm from "@/components/ExpenseForm";
import { createExpense } from "@/lib/action";
import { requireLogin } from "@/lib/userLogin";
import { getExpenses, getCategories} from "@/lib/db";


async function FormExpense() {
    const userId = await requireLogin();
    const categories = await getCategories(userId)
    return <ExpenseForm action={createExpense} categories={categories}/>

}

export default function NewExpense() {
    return (
        <>
            <h1 className="mb-10 text-4xl font-bold tracking-tight text-zinc-900">New Expense</h1>
            <Suspense fallback={<p>Connecting...</p>}>
                <FormExpense/>
            </Suspense>
        </>
    );
}