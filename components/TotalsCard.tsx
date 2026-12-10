import { formatAmount } from "@/lib/format";

export default function TotalsCard({ expenses, categories, amount }: {
    expenses: number;
    categories: number;
    amount: number;
}) {
    return (
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-violet-100 bg-white px-5 py-4">
                <dt className="text-base text-zinc-600">Total spent</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold text-zinc-900">$ {formatAmount(amount)}</dd>
            </div>
            <div className="rounded-lg border border-violet-100 bg-white px-5 py-4">
                <dt className="text-base text-zinc-600">Entries</dt>
                <dd className="mt-1 text-2xl font-semibold text-zinc-900">{expenses}</dd>
            </div>
            <div className="rounded-lg border border-violet-100 bg-white px-5 py-4">
                <dt className="text-base text-zinc-600">Categories</dt>
                <dd className="mt-1 text-2xl font-semibold text-zinc-900">{categories}</dd>
            </div>
        </dl>
    );
}
