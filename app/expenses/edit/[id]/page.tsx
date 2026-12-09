import { Suspense } from "react";
import ExpenseForm from "@/components/ExpenseForm";
import { updateExpenses } from "@/lib/action";
import { requireLogin } from "@/lib/userLogin";
import { getExpensesById, getCategories} from "@/lib/db";
import { notFound } from "next/navigation";


async function FormExpense(props: { params: Promise<{ id: string }> }) {
    
    const params = await props.params;
    const id = Number(params.id);
    if (Number.isNaN(id)) {
        notFound();
    }
    const userId = await requireLogin();
    const categories = await getCategories(userId)
    const expenses = await getExpensesById(userId, id)
    if (!expenses)
        notFound();
    return <ExpenseForm action={updateExpenses.bind(null, id.toString())} expense={expenses} categories={categories}/>

}

export default function EditExpense(props: { params: Promise<{ id: string }> }) {
    return (
        <>
            <h1 className="mb-10 text-4xl font-bold tracking-tight text-zinc-900">Edit Expense</h1>
            <Suspense fallback={<p>Loading...</p>}>
                <FormExpense params={props.params} />
            </Suspense>
        </>
    );
}