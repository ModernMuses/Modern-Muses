"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function navLinkClass(isActive: boolean): string {
  return [
    'px-3 py-2 rounded-md text-sm font-medium transition-colors',
    isActive ? 'bg-foreground text-background' : 'text-foreground/80 hover:text-foreground',
  ].join(' ');
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-foreground/10 sticky top-0 z-50 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            my-app
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/" className={navLinkClass(pathname === '/')}>Home</Link>
            <Link href="/about" className={navLinkClass(pathname === '/about')}>About</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
