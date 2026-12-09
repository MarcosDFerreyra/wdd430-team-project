import { auth } from '@clerk/nextjs/server';
import { connection } from 'next/server';

export async function requireLogin(): Promise<string> {
    // Marca la parte como dinámica: evita errores de cacheComponents al consultar la base
    await connection();
    const { userId } = await auth();
    if (!userId) {
        throw new Error('You must be signed in.');
    }
    return userId;
}