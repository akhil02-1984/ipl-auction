import { notFound } from "next/navigation";

export default function RoomPage({ params }: { params: { code: string } }) {
  // Shell page — actual auction logic in Phase 4
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 sticky top-0 z-10 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-zinc-900 dark:text-white">IPL Auction 3D</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
          Room: {params.code}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Auction room — coming in Phase 3 & 4.
        </p>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 mt-auto py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
          Fan project — not affiliated with the BCCI or IPL. No real money,
          payments, or prizes.
        </div>
      </footer>
    </div>
  );
}