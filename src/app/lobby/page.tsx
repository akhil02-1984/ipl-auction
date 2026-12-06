export default function LobbyPage() {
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
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/2">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
              Lobby
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              Create a room or join an existing one.
            </p>
            {/* Room list / create room form goes here in Phase 3 */}
            <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900/50 bg-white/50">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Rooms will appear here.
              </p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
              Create Room
            </h2>
            {/* Create room form goes here in Phase 3 */}
            <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900/50 bg-white/50">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Create room form goes here.
              </p>
            </div>
          </div>
        </div>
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