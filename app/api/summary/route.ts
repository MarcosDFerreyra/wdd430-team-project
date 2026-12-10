import { getSummary } from "@/lib/db";
import { requireLogin } from "@/lib/userLogin";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const month = searchParams.get("month");
    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
        return NextResponse.json({ error: "Missing or invalid month. Use YYYY-MM." }, { status: 400 })
    }
    const user_id = await requireLogin();
    const summary = await getSummary(user_id, month);
    const data = summary.map((row) => ({
        category_name: row.category_name,
        total_spent: Number(row.total_spent),
        entries: Number(row.entries),
    }))
    return NextResponse.json(data);
}