import { Category } from "@/lib/db";
import Link from "next/link";

export default function CategoryCard({ id, name }: Category) {
    return (
        <article>
            <h1>{name}</h1>
            <form action="">
                <button>
                    Delete
            </button>
            </form>
            <div>
                <Link href={`/categories/edit/${id}`}>
                    Edit
                </Link>
            </div>
      </article>  
    );
}