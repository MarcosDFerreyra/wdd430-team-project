import { Category } from "@/lib/db";
import Link from "next/link";
import { deleteCategory } from "@/lib/action";

export default function CategoryCard({ id, name }: Category) {
    return (
        <article className="flex items-center justify-between rounded-lg border border-violet-100 bg-white px-5 py-4">
            <h1 className="text-lg font-medium text-zinc-900">{name}</h1>
            <div className="flex items-center gap-4 text-base">
                <Link href={`/categories/edit/${id}`} className="text-violet-700 hover:underline">
                    Edit
                </Link>
                <form action={deleteCategory.bind(null, String(id))}>
                    <button type="submit" className="text-red-700 hover:underline">Delete</button>
                </form>
            </div>
        </article>  
    );
}