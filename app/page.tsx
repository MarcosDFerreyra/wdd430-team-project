import { Suspense } from "react";
import { sql } from "@/lib/db";

async function DbTest() {
  const rows = await sql`SELECT NOW()`;
  return <p className="text-zinc-600">Database time: {String(rows[0].now)}</p>;
}

export default function Home() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-semibold text-zinc-900">Welcome To CashTrail</h1>
      <Suspense fallback={<p>Connecting...</p>}>
        <DbTest />
      </Suspense>
    </>
  );
}