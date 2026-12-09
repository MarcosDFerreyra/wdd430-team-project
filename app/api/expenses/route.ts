import { NextResponse } from 'next/server';
import { auth } from "@clerk/nextjs/server";
import { getExpenses } from '@/lib/db';

export async function GET() {
    const { userId } = await auth();
    const expenses = await getExpenses(userId!);
    return NextResponse.json(expenses);
}