"use client";
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { formatAmount } from "@/lib/format";

type Row = { category_name: string | null; total_spent: number; entries: number };

const COLORS = ["#7c3aed", "#a78bfa", "#c4b5fd", "#ddd6fe", "#ede9fe"];
const NO_CATEGORY_COLOR = "#a1a1aa";
const OTHER_COLOR = "#d4d4d8";
const TOP = 5;

function colorFor(row: Row, i: number) {
    if (i >= TOP) return OTHER_COLOR;
    if (!row.category_name) return NO_CATEGORY_COLOR;
    return COLORS[i];
}

export default function MonthlySummary({ initialMonth }: { initialMonth: string }) {
    const [month, setMonth] = useState(initialMonth);
    const [rows, setRows] = useState<Row[]>([]);

    useEffect(() => {
        async function loadSummary() {
            const res = await fetch(`/api/summary?month=${month}`);
            const data = await res.json();
            setRows(data);
        }
        loadSummary();
    }, [month]);

    function changeMonth(step: number) {
        const [year, m] = month.split("-").map(Number);
        const date = new Date(year, m - 1 + step, 1);
        const newMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        setMonth(newMonth);
    }

    const [year, m] = month.split("-").map(Number);
    const label = new Date(year, m - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });

    const total = rows.reduce((sum, row) => sum + row.total_spent, 0);
    const entries = rows.reduce((sum, row) => sum + row.entries, 0);

    const chartData = rows.slice(0, TOP).map((row, i) => ({
        name: row.category_name ?? "No category",
        value: row.total_spent,
        color: colorFor(row, i),
    }));
    const others = rows.slice(TOP).reduce((sum, row) => sum + row.total_spent, 0);
    if (others > 0) {
        chartData.push({ name: "Other", value: others, color: OTHER_COLOR });
    }

    return (
        <>
            <div className="mb-8 flex items-center gap-2">
                <button onClick={() => changeMonth(-1)} aria-label="Previous month"
                    className="rounded-lg border border-violet-200 bg-white px-3 py-1 hover:bg-violet-100">‹</button>
                <span className="min-w-44 text-center text-lg font-semibold">{label}</span>
                <button onClick={() => changeMonth(1)} aria-label="Next month"
                    className="rounded-lg border border-violet-200 bg-white px-3 py-1 hover:bg-violet-100">›</button>
            </div>

            {rows.length === 0 ? (
                <p className="text-zinc-600">No expenses this month.</p>
            ) : (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <article className="flex flex-col items-center justify-center gap-4 rounded-lg border border-violet-100 bg-white p-6">
                        <div className="relative h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={chartData} dataKey="value" nameKey="name"
                                        innerRadius="62%" outerRadius="95%" stroke="none" isAnimationActive={false}>
                                        {chartData.map((item) => (
                                            <Cell key={item.name} fill={item.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-base text-zinc-600">Total</span>
                                <span className="font-mono text-xl font-semibold">$ {formatAmount(total)}</span>
                            </div>
                        </div>
                        <span className="text-base text-zinc-500">{entries} entries this month</span>
                    </article>

                    <article className="rounded-lg border border-violet-100 bg-white px-5 py-4">
                        <h2 className="mb-4 text-lg font-medium text-zinc-600">By category</h2>
                        <ul className="flex flex-col gap-4">
                            {rows.map((row, i) => {
                                const color = colorFor(row, i);
                                return (
                                    <li key={row.category_name ?? "none"}>
                                        <div className="flex justify-between">
                                            <span className="flex items-center gap-2">
                                                <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: color }} />
                                                {row.category_name ?? "No category"}
                                            </span>
                                            <span className="font-mono">$ {formatAmount(row.total_spent)}</span>
                                        </div>
                                        <div className="mt-1 h-1.5 rounded bg-violet-50">
                                            <div className="h-1.5 rounded" style={{ width: `${(row.total_spent / total) * 100}%`, backgroundColor: color }} />
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </article>
                </div>
            )}
        </>
    );
}
