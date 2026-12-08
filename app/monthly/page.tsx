import { Suspense } from "react";

export default function Monthly() {
    return (
        <>
            <h1 className="text-2xl font-semibold text-zinc-900">Monthly Expenses</h1>

            <Suspense fallback={<p>Connecting...</p>}>
                
            </Suspense>
        </>
    );
}