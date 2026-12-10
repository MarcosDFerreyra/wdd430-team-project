import { Suspense } from "react";
import CategoryCard from "@/components/CategoryCard";
import { getCategories} from "@/lib/db";
import { requireLogin } from "@/lib/userLogin";
import Link from "next/link";

async function CategoryList() {
    const userId = await requireLogin();
    const categories = await getCategories(userId);
    if (categories.length === 0) {
        return <p className="text-zinc-600">No categories yet. Create your first one with New Category.</p>;
    }
    return (
        <div className="flex flex-col gap-3">
            {categories.map((category) => (
                <CategoryCard key={category.id} id={category.id} name={category.name} />
            ))}
        </div>
    );
}

export default async function Categories() {
    return (
        <>
            <div className="mb-10 flex items-center justify-between gap-4">
                <h1 className="text-3xl font-bold sm:text-4xl tracking-tight text-zinc-900">Categories</h1>
                <Link href={"/categories/new"} className="shrink-0 whitespace-nowrap rounded-lg bg-zinc-800 px-4 py-2 text-base text-zinc-50 transition-colors hover:bg-zinc-700">New Category
                </Link>
            </div>
            <Suspense fallback={<p>Connecting...</p>}>
                <CategoryList />
            </Suspense>
        </>
    );
} 