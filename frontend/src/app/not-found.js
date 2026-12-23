import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found — AutoNeural Institute of Technology',
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#070B18] text-white flex items-center justify-center px-6 py-20">
      <div className="max-w-lg w-full text-center">
        <p className="font-mono text-sm uppercase tracking-[0.22em] text-[#F59E0B] mb-3">
          404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
          The page you are looking for may have moved or does not exist. Return to the main page to explore the AI Masterclass or sign in to your portal.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#EA580C] px-6 py-3 text-sm font-bold text-[#070B18] transition-opacity hover:opacity-90"
          >
            Back to Home
          </Link>
          <Link
            href="/checkout"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Reserve a Seat
          </Link>
        </div>
      </div>
    </main>
  );
}
