"use client"
import { type StateExpenses } from "@/lib/action";
import { useActionState } from 'react';
import { Expenses} from "@/lib/db";

const initialState: StateExpenses = { message: null, errors: {} }
const labelClass = "mb-2 block text-base font-medium text-zinc-700";
const inputClass = "w-full rounded-lg border border-zinc-300 bg-white p-3 text-lg text-zinc-900 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/30";


const today = new Date().toLocaleDateString("en-CA");

export default function ExpenseForm({ action, expense, categories }: {
    action: (prevState: StateExpenses, formData: FormData) => Promise<StateExpenses>;
    expense?: Expenses;
    categories: { id: number, name: string }[];
}) {
    const [state, formAction, isPending] = useActionState(action, initialState);

    return (
        <form action={formAction} className="flex max-w-2xl flex-col gap-6 rounded-xl border border-violet-100 bg-white p-5 sm:p-8">
            {state.message ? (
                <p className="rounded-lg bg-red-50 p-3 text-base text-red-700">{state.message}</p>
            ) : null}

            <div>
                <label htmlFor="amount" className={labelClass}>Amount</label>
                <div
                    className={`flex items-center gap-3 rounded-lg border bg-white px-4 py-3 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-600/30 ${state.errors?.amount ? "border-red-700" : "border-zinc-300"}`}
                >
                    <span className="font-mono text-3xl text-zinc-400" aria-hidden="true">$</span>
                    <input
                        id="amount"
                        name="amount"
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        placeholder="0.00"
                        className="w-full bg-transparent font-mono text-3xl font-semibold text-zinc-900 placeholder:text-zinc-300 focus:outline-none"
                        aria-describedby="amount-error"
                        defaultValue={expense?.amount}
                    />
                </div>
                <div id="amount-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.amount?.map((error) => (
                        <p key={error} className="mt-2 text-base text-red-700">{error}</p>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-4">
                <div>
                    <label htmlFor="date" className={labelClass}>Date</label>
                    <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        max={today}
                        className={inputClass}
                        aria-describedby="date-error"
                        defaultValue={expense?.date ? new Date(expense.date).toISOString().slice(0, 10) : today}
                    />
                    <div id="date-error" aria-live="polite" aria-atomic="true">
                        {state.errors?.date?.map((error) => (
                            <p key={error} className="mt-2 text-base text-red-700">{error}</p>
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="category_id" className={labelClass}>Category</label>
                    <select
                        id="category_id"
                        name="category_id"
                        className={inputClass}
                        aria-describedby="categoryId-error"
                        defaultValue={expense?.category_id ?? ""}
                    >
                        <option value="">No category</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </select>
                    <div id="categoryId-error" aria-live="polite" aria-atomic="true">
                        {state.errors?.categoryId?.map((error) => (
                            <p key={error} className="mt-2 text-base text-red-700">{error}</p>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
                <button
                    type="submit"
                    disabled={isPending}
                    className="flex-1 rounded-lg bg-zinc-800 px-8 py-3 text-lg sm:flex-none font-medium text-zinc-50 transition-colors hover:bg-zinc-700 disabled:opacity-60"
                >
                    {isPending ? "Saving..." : expense ? "Update expense" : "Save expense"}
                </button>
                <a href="/expenses" className="text-lg text-zinc-600 hover:underline">Cancel</a>
            </div>
        </form>
    );
}
