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

export async function getCategoryById(userId:string, id: number): Promise<Category | null> {
    const rows = await sql<Category[]>
    `SELECT id, name FROM categories
    where user_id = ${userId} and id = ${id}`;
    return rows[0] ?? null;
}

export interface Expenses {
    id: number;
    user_id?: string;
    category_id: number | null;
    amount: number | string;
    date: Date | string;
    category_name?: string | null;
}

export async function getExpenses(userId: string): Promise<Expenses[]> {
    return await sql<Expenses[]>`
        SELECT
            e.id, e.category_id, e.amount, e.date,
            c.name AS category_name
        FROM expenses e
        LEFT JOIN categories c ON c.id = e.category_id
        WHERE e.user_id = ${userId}
        ORDER BY e.date DESC
    `;
}

export async function getExpensesById(userId: string, id: number): Promise<Expenses | null> {
    const rows = await sql<Expenses[]>
        `SELECT id, category_id, amount, date FROM expenses
    where user_id = ${userId} and id = ${id}`;
    return rows[0] ?? null;
}

export async function getRecentExpenses(userId: string, limit : number): Promise<Expenses[]> {
    return await sql<Expenses[]>`
        SELECT
            e.id, e.category_id, e.amount, e.date,
            c.name AS category_name
        FROM expenses e
        LEFT JOIN categories c ON c.id = e.category_id
        WHERE e.user_id = ${userId}
        ORDER BY e.date DESC
        limit ${limit};
    `;
}

export async function getTotals(userId: string) {
    const rows =  await sql`
    SELECT
        (SELECT COUNT(*) FROM expenses WHERE user_id = ${userId}) AS total_entries,
        (SELECT COUNT(*) FROM categories WHERE user_id = ${userId}) AS total_categories,
        (SELECT COALESCE(SUM(amount), 0) FROM expenses WHERE user_id = ${userId}) AS total_spent
    `;
    return rows[0];
}

export interface Summary {
    category_name: string | null;
    total_spent: string;
    entries: string;
}

export async function getSummary(userId: string, month: string) {
    const rows = await sql<Summary[]>`
    SELECT  c.name AS category_name, SUM(e.amount) AS total_spent, count(*) AS entries
    FROM expenses e
    LEFT JOIN categories c 
    ON c.id = e.category_id
    WHERE e.user_id = ${userId} and to_char(e.date, 'YYYY-MM') = ${month}
    GROUP BY category_name
    ORDER BY total_spent DESC
    `;
    return rows;
}
