import Link from 'next/link';
import { Suspense } from 'react';
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';

export default function Header() {
    return (
        <header className="bg-zinc-900">
            <div className="flex items-center justify-between px-8 py-5">
                <Link href="/" id="header-title" className="text-3xl font-bold tracking-tight text-zinc-50">
                    CashTrail
                </Link>
                <div className="flex items-center gap-3">
                    <Suspense>
                        <Show when="signed-out">
                            <SignInButton>
                                <button className="rounded-lg border border-zinc-600 px-5 py-2.5 text-base text-zinc-100 transition-colors hover:bg-zinc-800">
                                    Log in
                                </button>
                            </SignInButton>
                            <SignUpButton>
                                <button className="rounded-lg bg-violet-600 px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-violet-500">
                                    Register
                                </button>
                            </SignUpButton>
                        </Show>
                        <Show when="signed-in">
                            <UserButton />
                        </Show>
                    </Suspense>
                </div>
            </div>
        </header>
    );
}
