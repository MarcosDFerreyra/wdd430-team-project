import { Suspense } from "react";
import MonthlySummary from "@/components/MonthlySummary";
import { connection } from "next/server";

async function Summary() {
    await connection();
    const month = new Date()
        .toLocaleDateString("en-CA", { timeZone: "America/Argentina/Buenos_Aires" })
        .slice(0, 7);
    return <MonthlySummary initialMonth={month} />;
}
export default function SummaryPage() {
    return (
        <>
            <h1 className="mb-10 text-4xl font-bold tracking-tight text-zinc-900">Monthly Summary</h1>

            <Suspense fallback={<p>Connecting...</p>}>
                <Summary/>
            </Suspense>
        </>
    );
}