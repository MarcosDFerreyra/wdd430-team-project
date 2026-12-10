import { Suspense } from "react";
import CategoryForm from "@/components/CategoryForm";
import { updateCategory } from "@/lib/action";
import { notFound } from "next/navigation";
import { getCategoryById } from "@/lib/db";
import { requireLogin } from "@/lib/userLogin";

async function EditCategoryForm(props: { params: Promise<{ id: string }> }) {
    
    const params = await props.params;
    const id = Number(params.id);
    if (Number.isNaN(id)) {
        notFound();
    }
    const user_id = (await requireLogin());
    const category = await getCategoryById(user_id, id);
    if (!category)
        notFound();
    return <CategoryForm action={updateCategory.bind(null, id.toString())} category={category}/>
}

export default function EditCategory(props: { params: Promise<{ id: string }> }) {
    return (
        <>
            <h1 className="mb-10 text-4xl font-bold tracking-tight text-zinc-900">Edit Category</h1>
            <Suspense fallback={<p>Connecting...</p>}>
                <EditCategoryForm params={props.params} />
            </Suspense>
        </>
    );
}