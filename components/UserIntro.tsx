import { SignUpButton } from "@clerk/nextjs";

export default function Intro() {
    return (
        <section className="max-w-3xl">
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900">
                Track your spending in seconds.
            </h1>
            <p className="mt-4 text-xl text-zinc-600">
                Log an expense, pick a category, and see where your money goes each month.
            </p>
            <SignUpButton>
                <button className="mt-8 rounded-lg bg-violet-600 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-violet-500">
                    Get started, it is free
                </button>
            </SignUpButton>

            <div className="mt-12 grid grid-cols-3 gap-4">
                <div className="rounded-lg border border-violet-100 bg-white p-5">
                    <h2 className="font-semibold text-zinc-900">Quick entry</h2>
                    <p className="mt-1 text-base text-zinc-600">Add an expense in a few taps.</p>
                </div>
                <div className="rounded-lg border border-violet-100 bg-white p-5">
                    <h2 className="font-semibold text-zinc-900">Your categories</h2>
                    <p className="mt-1 text-base text-zinc-600">Organize your spending your way.</p>
                </div>
                <div className="rounded-lg border border-violet-100 bg-white p-5">
                    <h2 className="font-semibold text-zinc-900">Monthly summary</h2>
                    <p className="mt-1 text-base text-zinc-600">See your totals by category.</p>
                </div>
            </div>
        </section>
    );
}