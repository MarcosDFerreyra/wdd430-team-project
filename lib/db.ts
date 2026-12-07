import postgres from 'postgres';

export const sql = postgres(process.env.DATABASE_URL!, { prepare: false });

export interface Category {
    id: number;
    user_id?: string;
    name: string;
}


export async function getCategories(userId: string): Promise<Category[]> {
    const rows = await sql<Category[]>
        `SELECT id, name FROM categories
        WHERE user_id = ${userId}`;
    return rows;
}

export async function getCategoryById(userId:string, id: number): Promise<Category> {
    const rows = await sql<Category[]>
    `SELECT id, name FROM categories
    where user_id = ${userId} and id = ${id}`;
    return rows[0] ?? null;
}