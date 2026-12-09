import { Suspense } from "react";

export default function Monthly() {
    return (
        <>
            <h1 className="mb-10 text-4xl font-bold tracking-tight text-zinc-900">Monthly Expenses</h1>

            <Suspense fallback={<p>Connecting...</p>}>
                
            </Suspense>
        </>
    );
}