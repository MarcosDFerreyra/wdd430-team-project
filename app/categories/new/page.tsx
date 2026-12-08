import { Suspense } from "react";
import CategoryForm from "@/components/CategoryForm";
import { createCategory } from "@/lib/action";

export default function NewCategory() {
    return (
        <>
            <h1 className="mb-6 text-2xl font-semibold text-zinc-900">Welcome To CashTrail</h1>
            <Suspense fallback={<p>Connecting...</p>}>
                <CategoryForm action={createCategory}/>
            </Suspense>
        </>
    );
}