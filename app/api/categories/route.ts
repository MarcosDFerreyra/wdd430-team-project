import { NextResponse } from 'next/server';
import { auth } from "@clerk/nextjs/server";
import { getCategories } from '@/lib/db';

export async function GET() {
    const { userId } = await auth();
    const categories = await getCategories(userId!);
    return NextResponse.json(categories);
}