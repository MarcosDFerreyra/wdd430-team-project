import { Suspense } from "react";
import Dashboard from "@/components/Dashboard";
import Intro from "@/components/UserIntro";
import { auth } from "@clerk/nextjs/server";

async function HomeContent() {
  const { userId } = await auth();
  return userId ? <Dashboard /> : <Intro />;
}

export default function Home() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <HomeContent />
    </Suspense>
  );
}
