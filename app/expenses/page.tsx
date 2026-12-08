import { Suspense } from "react";

export default function Expenses() {
    return (
        <>
            <h1 className="text-2xl font-semibold text-zinc-900">Expenses</h1>

            <Suspense fallback={<p>Connecting...</p>}>
                
            </Suspense>
        </>
    );
}