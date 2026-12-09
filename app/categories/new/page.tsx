import { Suspense } from "react";
import CategoryForm from "@/components/CategoryForm";
import { createCategory } from "@/lib/action";

export default function NewCategory() {
    return (
        <>
            <h1 className="mb-10 text-4xl font-bold tracking-tight text-zinc-900">New Category</h1>
            <Suspense fallback={<p>Connecting...</p>}>
                <CategoryForm action={createCategory}/>
            </Suspense>
        </>
    );
}