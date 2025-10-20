export default function Footer() {
  return (
    <footer className="border-t border-foreground/10 py-8 mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-sm text-foreground/70 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          © {new Date().getFullYear()} <span className="font-medium">my-app</span>. All rights
          reserved.
        </p>
        <p>
          Built with <a className="underline hover:no-underline" href="https://nextjs.org" target="_blank" rel="noreferrer">Next.js</a> and <a className="underline hover:no-underline" href="https://tailwindcss.com" target="_blank" rel="noreferrer">Tailwind CSS</a>.
        </p>
      </div>
    </footer>
  );
}
