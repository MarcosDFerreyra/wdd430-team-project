import { auth } from '@clerk/nextjs/server';

export async function requireLogin(): Promise<string> {
    const { userId } = await auth();
    if (!userId) {
        throw new Error('You must be signed in.');
    }
    return userId;
}