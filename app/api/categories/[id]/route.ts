import { NextResponse } from 'next/server';
import { auth } from "@clerk/nextjs/server";
import { getCategoryById } from '@/lib/db';

export async function GET(request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { userId } = await auth();
    const { id: idParams } = await params
    const id = Number(idParams);
    if (Number.isNaN(id)) {
        return NextResponse.json({error: "Invalid id"}, {status: 400})
    }
    const categories = await getCategoryById(userId!, id);
    if (!categories) {
        return NextResponse.json({ error: "Categorie not found" }, { status: 404 })
    }
    return NextResponse.json(categories);
}