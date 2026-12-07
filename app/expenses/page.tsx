import { Suspense } from "react";

export default function Expenses() {
    return (
        <>
            <h1 className="text-xl">Welcome To CashTrail</h1>
            <Suspense fallback={<p>Connecting...</p>}>
                
            </Suspense>
        </>
    );
}