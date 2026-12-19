import { Link } from 'react-router';

export function NotFoundPage() {
    return (
        <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-6 py-28 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-terracotta">404</p>
            <h1 className="mt-3 font-editorial text-4xl text-obsidian sm:text-5xl">
                Space Not Found
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-umber">
                The page you are looking for has moved or no longer exists.
            </p>
            <Link
                to="/"
                className="mt-8 bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-terracotta"
            >
                Return Home
            </Link>
        </section>
    );
}