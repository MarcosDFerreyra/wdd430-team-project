'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/expenses', label: 'Expenses' },
    { href: '/categories', label: 'Categories' },
    { href: '/summary', label: 'Summary' },
];

const linkClasses =
    'block rounded-lg px-3 py-2 text-base lg:px-4 lg:py-3 lg:text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400';

export default function NavLinks() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-row flex-wrap gap-1 lg:flex-col" aria-label="Main navigation">
            {navLinks.map(({ href, label }) => {
                const isActive = pathname === href;

                return (
                    <Link
                        key={href}
                        href={href}
                        className={`${linkClasses} ${isActive ? 'bg-zinc-700 text-zinc-50' : 'text-zinc-300 hover:bg-zinc-700/60 hover:text-zinc-50'}`}
                        aria-current={isActive ? 'page' : undefined}
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}
