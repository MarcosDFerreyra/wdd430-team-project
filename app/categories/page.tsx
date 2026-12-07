import { Suspense } from "react";
import CategoryCard from "@/components/CategoryCard";
import { getCategories, getCategoryById } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";

async function CategoryList() {
    const { userId } = await auth();
    const categories = await getCategories(userId!);
    return (
        <div>
            {categories.map((category) => (
                <CategoryCard key={category.id} id={category.id} name={category.name} />
            ))}
        </div>
    );
}

export default async function Categories() {
    return (
        <>
            <h1 className="text-xl">Categories</h1>
            <Suspense fallback={<p>Connecting...</p>}>
                <CategoryList/>
            </Suspense>
        </>
    );
} 