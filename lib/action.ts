'use server'

import { z } from "zod";
import { sql } from "./db";
import { revalidatePath } from "next/cache";
import { redirect } from 'next/navigation';
import { requireLogin } from "./userLogin";
/////Categories

//requerimientos categories
const CategoriesSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters")
})

export type State = {
    errors?: {
        name?: string[];
    }
    message?: string | null;
}

export async function createCategory(prevState: State, formData: FormData): Promise<State> {
    const userId = (await requireLogin()).toString();
    const validateFields = CategoriesSchema.safeParse({
        name: formData.get("name")
    })

    if (!validateFields.success) {
        return {
            errors: validateFields.error.flatten().fieldErrors,
            message: 'Missing or invalid fields. Failed to create Category.',
        };
    }
    const { name } = validateFields.data;
    const capitalized = name.charAt(0).toUpperCase() + name.slice(1);
    try {
        await sql`
        INSERT INTO categories (user_id, name)
        Values (${userId}, ${capitalized})
    `;
    } catch {
        return {
            message: 'Database Error: Failed to create Category.',
        };

    }
    revalidatePath('/categories')
    redirect('/categories');
}

export async function updateCategory(id: string, prevState: State, formData: FormData) {
    const userId = (await requireLogin()).toString();

    const raw = {
        name: formData.get("name")
    };

    const parsed = CategoriesSchema.safeParse(raw);
    if (!parsed.success) {
        return { errors: parsed.error.flatten().fieldErrors, message: 'Missing or invalid fields.' };
    }
    const { name } = parsed.data;
    const capitalized = name.charAt(0).toUpperCase() + name.slice(1);
    try {
        await sql`
        UPDATE categories
        SET name = ${capitalized}
        WHERE user_id = ${userId} AND id = ${id}
        `;
    } catch {
        return {
            message: 'Database Error: Failed to create Category.',
        };
    }
    revalidatePath('/categories')
    redirect('/categories');
}

export async function deleteCategory(id: string) {
    const userId = (await requireLogin()).toString();
    await sql`
    DELETE FROM categories
            WHERE user_id = ${userId} AND id = ${id}`;
    revalidatePath('/categories')
    redirect('/categories')
}

/////Expenses

//requerimientos expenses
const ExpensesSchema = z.object({
    amount: z.coerce
        .number({ message: 'Enter a valid amount.' })
        .positive('Amount must be greater than 0.'),
    date: z
        .string()
        .date('Enter a valid date.')
        .refine(
            (date) => date <= new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }),
            'Date cannot be in the future.'
        ),
    categoryId: z.string().optional(),
});

export type StateExpenses = {
    errors?: {
        categoryId?: string[];
        amount?: string[];
        date?: string[];
    }
    message?: string | null;
}

export async function createExpense(prevState: StateExpenses, formData: FormData): Promise<StateExpenses> {
    const userId = (await requireLogin()).toString();
    const validateFields = ExpensesSchema.safeParse({
        categoryId: formData.get("category_id"),
        amount: formData.get("amount"),
        date: formData.get("date"),
    })

    if (!validateFields.success) {
        return {
            errors: validateFields.error.flatten().fieldErrors,
            message: 'Missing or invalid fields. Failed to create expense.',
        };
    }
    const { categoryId, amount, date } = validateFields.data;

    const categoryIdNumber = categoryId ? Number(categoryId) : null;
    try {
        await sql`
        INSERT INTO expenses (user_id, category_id, amount, date)
        Values (${userId}, 
        (select id from categories where id = ${categoryIdNumber} and user_id = ${userId}), 
        ${amount}, ${date})
    `;
    } catch {
        return {
            message: 'Database Error: Failed to create Expenses.',
        };

    }
    revalidatePath('/expenses')
    redirect('/expenses')
}

export async function updateExpenses(id: string, prevState: StateExpenses, formData: FormData) {
    const userId = (await requireLogin()).toString();

    const raw = {
        categoryId: formData.get("category_id"),
        amount: formData.get("amount"),
        date: formData.get("date"),
    };

    const parsed = ExpensesSchema.safeParse(raw);
    if (!parsed.success) {
        return { errors: parsed.error.flatten().fieldErrors, message: 'Missing or invalid fields.' };
    }
    const { categoryId, amount, date } = parsed.data;
    const categoryIdNumber = categoryId ? Number(categoryId) : null;
    try {
        await sql`
        UPDATE expenses
        SET category_id = (select id from categories where id = ${categoryIdNumber} and user_id = ${userId}), 
        amount = ${amount}, 
        date = ${date}
        WHERE user_id = ${userId} AND id = ${id}`;
    } catch {
        return {
            message: 'Database Error: Failed to create Expenses.',
        };
    }
    revalidatePath('/expenses')
    redirect('/expenses')
}

export async function deleteExpenses(id: string) {
    const userId = (await requireLogin()).toString();
    await sql`
    DELETE FROM expenses
        WHERE user_id = ${userId} AND id = ${id}`;
    revalidatePath('/expenses')
    redirect('/expenses')
}
