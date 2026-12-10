import Link from "next/link";
import { Expenses } from "@/lib/db";
import { formatDate, formatAmount } from "@/lib/format";
import { deleteExpenses } from "@/lib/action";

export default function ExpensesCard({ id, amount, date, category_name }: Expenses) {
    const categoryBadge = category_name ? (
        <span className="rounded-md bg-violet-100 px-3 py-1 text-sm font-medium text-violet-900">
            {category_name}
        </span>
    ) : (
        <span className="text-sm text-zinc-500">No category</span>
    );

    return (
        <details name="expense-menu" className="group overflow-hidden rounded-lg border border-violet-100 bg-white open:border-violet-200">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 md:grid md:grid-cols-3 [&::-webkit-details-marker]:hidden">
                {/* Monto (y en celular, la fecha abajo) */}
                <span className="flex flex-col gap-0.5">
                    <span className="font-mono text-lg font-semibold text-zinc-900">
                        $ {formatAmount(amount)}
                    </span>
                    <span className="text-sm text-zinc-600 md:hidden">{formatDate(date)}</span>
                </span>

                {/* Categoría centrada (solo compu) */}
                <span className="hidden md:block md:justify-self-center">{categoryBadge}</span>

                {/* Celular: categoría + puntos. Compu: fecha + puntos */}
                <span className="flex items-center justify-end gap-3">
                    <span className="md:hidden">{categoryBadge}</span>
                    <span className="hidden text-base text-zinc-600 md:inline">{formatDate(date)}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-md text-zinc-600 group-open:bg-violet-100 group-open:text-zinc-900 md:h-8 md:w-8">
                        <svg viewBox="0 0 6 20" fill="currentColor" aria-hidden="true" className="h-6 w-[7px] md:h-5 md:w-1.5">
                            <circle cx="3" cy="3" r="2.5" />
                            <circle cx="3" cy="10" r="2.5" />
                            <circle cx="3" cy="17" r="2.5" />
                        </svg>
                        <span className="sr-only">Options</span>
                    </span>
                </span>
            </summary>

            <div className="grid grid-cols-2 border-t border-violet-100 bg-violet-50/50">
                <Link
                    href={`/expenses/edit/${id}`}
                    className="py-2.5 text-center text-base font-medium text-violet-700 transition-colors hover:bg-violet-100"
                >
                    Edit
                </Link>
                <form action={deleteExpenses.bind(null, String(id))} className="border-l border-violet-100">
                    <button
                        type="submit"
                        className="w-full py-2.5 text-base font-medium text-red-700 transition-colors hover:bg-red-50"
                    >
                        Delete
                    </button>
                </form>
            </div>
        </details>
    );
}
