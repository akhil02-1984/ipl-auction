"use client";   
   import Link from "next/link"; 
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

export default function Home() {
  const supabase = createClient();
  const [user, setUser] = useState<{ name: string | null } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ? { name: data.user.user_metadata?.name ?? null } : null);
      setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ? { name: session.user.user_metadata?.name ?? null } : null);
      setLoading(false);
    });
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-black">
        <p className="text-zinc-600 dark:text-zinc-400">Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 sticky top-0 z-10 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-zinc-900 dark:text-white">IPL Auction 3D</span>
            </Link>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">
                    Welcome, {user.name || "Player"}
                  </span>
                  <button
                    onClick={() => supabase.auth.signOut()}
                    className="text-sm text-zinc-600 dark:text-zinc-400 hover:underline"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-medium text-zinc-900 dark:text-white underline"
                >
                  Sign in with Google
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
            IPL Auction 3D
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
            A free, private-room IPL auction game. Sign in with Google, invite
            friends, pick a team, and bid live inside a 3D auction hall.
          </p>
          {user ? (
            <Link
              href="/lobby"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-colors"
            >
              Go to Lobby
            </Link>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-colors"
            >
              Sign in with Google
            </Link>
          )}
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