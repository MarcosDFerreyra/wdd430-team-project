import Link from "next/link";

export default function NotFound() {
    return (
        <section className="max-w-3xl">
            <h1 className="mt-2 text-5xl font-bold tracking-tight text-zinc-900">
                Page not found
            </h1>
            <p className="mt-4 text-xl text-zinc-600">
                We couldn't find the page you're looking for.
            </p>
            <Link
                href="/"
                className="mt-8 inline-block rounded-lg bg-violet-600 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-violet-500"
            >
                Back to Home
            </Link>
        </section>
    );
}