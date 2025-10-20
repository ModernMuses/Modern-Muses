export const metadata = {
  title: 'About',
  description: 'Learn more about this starter',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">About</h1>
      <p className="mt-4 text-foreground/80">
        This is a minimal, modern starter built with Next.js App Router, TypeScript, Tailwind CSS
        v4, ESLint, and Prettier. It includes a reusable Navbar and Footer and a simple landing page
        with a hero, features, and CTA.
      </p>
    </div>
  );
}
