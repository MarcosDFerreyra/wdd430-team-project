"use client";
import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
    return (
        <section className="max-w-3xl">
            <p className="font-mono text-lg font-semibold text-violet-600">Error</p>
            <h1 className="mt-2 text-5xl font-bold tracking-tight text-zinc-900">
                Something went wrong
            </h1>
            <p className="mt-4 text-xl text-zinc-600">
                Please try again or go back to the home page.
            </p>
            <div className="mt-8 flex gap-4">
                <button
                    onClick={() => reset()}
                    className="rounded-lg bg-violet-600 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-violet-500"
                >
                    Try again
                </button>
                <Link
                    href="/"
                    className="rounded-lg border border-violet-200 bg-white px-6 py-3 text-lg font-semibold text-zinc-900 transition-colors hover:bg-violet-100"
                >
                    Back to Home
                </Link>
            </div>
        </section>
    );
}