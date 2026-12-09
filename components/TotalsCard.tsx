import { formatAmount } from "@/lib/format";

export default function TotalsCard({ expenses, categories, amount }: {
    expenses: number;
    categories: number;
    amount: number;
}) {
    return (
        <article className="rounded-lg border border-violet-100 bg-white px-5 py-4">
            <h2 className="mb-3 text-lg font-medium text-zinc-600">Totals</h2>
            <dl className="flex flex-col gap-2 text-lg">
                <div className="flex justify-between">
                    <dt className="text-zinc-600">Total spent</dt>
                    <dd className="font-mono font-semibold text-zinc-900">$ {formatAmount(amount)}</dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-zinc-600">Entries</dt>
                    <dd className="font-semibold text-zinc-900">{expenses}</dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-zinc-600">Categories</dt>
                    <dd className="font-semibold text-zinc-900">{categories}</dd>
                </div>
            </dl>
        </article>
    );
}
