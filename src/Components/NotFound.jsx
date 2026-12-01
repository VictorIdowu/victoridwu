import Link from "next/link";

const NotFound = () => (
  <section className="page flex min-h-[70svh] flex-col items-start justify-center gap-5 pt-24">
    <p className="font-mono text-sm text-accent">404</p>
    <h1 className="text-4xl font-medium tracking-tight sm:text-6xl">Nothing here.</h1>
    <p className="text-muted">Sorry, the page you&apos;re looking for doesn&apos;t exist.</p>
    <Link href="/" className="btn-primary mt-4">
      ← Back home
    </Link>
  </section>
);

export default NotFound;
