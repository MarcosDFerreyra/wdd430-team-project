import { Suspense } from "react";
import Dashboard from "@/components/Dashboard";
import Intro from "@/components/UserIntro";
import { auth } from "@clerk/nextjs/server";

async function HomeSeting() {
  const { userId } = await auth();
  return userId ? <Dashboard /> : <Intro />;
}

export default function Home() {
  return (
    <>
      <section>
        <Suspense fallback={<p>Loading totals...</p>}>
          <HomeSeting />
        </Suspense>
      </section>
    </>
  );
}