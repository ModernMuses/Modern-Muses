import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0)_100%)]" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Build faster with <span className="text-foreground/80">my-app</span>
            </h1>
            <p className="mt-6 text-lg text-foreground/70">
              A modern Next.js + TypeScript + Tailwind CSS starter using the App Router, ESLint,
              and Prettier.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-5 py-3 text-sm font-medium hover:opacity-90"
              >
                Learn more
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-5 py-3 text-sm font-medium hover:bg-foreground/5"
              >
                Explore features
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="rounded-xl border border-foreground/10 p-6">
            <div className="text-2xl">⚡</div>
            <h3 className="mt-3 text-lg font-semibold">Next.js App Router</h3>
            <p className="mt-2 text-foreground/70">
              Route handlers, nested layouts, server components – all set up and ready.
            </p>
          </div>
          <div className="rounded-xl border border-foreground/10 p-6">
            <div className="text-2xl">🎨</div>
            <h3 className="mt-3 text-lg font-semibold">Tailwind CSS v4</h3>
            <p className="mt-2 text-foreground/70">Utility-first styling with a minimal base and modern theming.</p>
          </div>
          <div className="rounded-xl border border-foreground/10 p-6">
            <div className="text-2xl">🛡️</div>
            <h3 className="mt-3 text-lg font-semibold">TypeScript, ESLint, Prettier</h3>
            <p className="mt-2 text-foreground/70">Strong types, linting, and consistent formatting baked in.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="rounded-2xl border border-foreground/10 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">Ready to start?</h2>
          <p className="mt-2 text-foreground/70">Run the app locally and make it yours.</p>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-foreground text-background px-5 py-3 text-sm font-medium hover:opacity-90"
          >
            Read the docs
          </a>
        </div>
      </section>
    </div>
  );
}
