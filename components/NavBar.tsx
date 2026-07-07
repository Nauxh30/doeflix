"use client";

import Link from "next/link";
import { Search, UserRound, Shield } from "lucide-react";
import { motion } from "framer-motion";

export function NavBar({ search, onSearch }: { search?: string; onSearch?: (value: string) => void }) {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-obsidian/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-2xl font-black tracking-wide text-netflix">DoeFlix</Link>
        <div className="ml-auto hidden items-center rounded-full border border-white/10 bg-white/5 px-3 py-2 sm:flex">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            value={search ?? ""}
            onChange={(event) => onSearch?.(event.target.value)}
            placeholder="Search collections"
            className="w-52 bg-transparent px-3 text-sm text-white outline-none placeholder:text-zinc-500"
          />
        </div>
        <Link href="/admin" aria-label="Creator dashboard" className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10">
          <Shield className="h-5 w-5" />
        </Link>
        <div className="rounded-full bg-netflix p-2">
          <UserRound className="h-5 w-5" />
        </div>
      </div>
      <div className="px-4 pb-3 sm:hidden">
        <div className="mx-auto flex max-w-7xl items-center rounded-full border border-white/10 bg-white/5 px-3 py-2">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            value={search ?? ""}
            onChange={(event) => onSearch?.(event.target.value)}
            placeholder="Search collections"
            className="w-full bg-transparent px-3 text-sm text-white outline-none placeholder:text-zinc-500"
          />
        </div>
      </div>
    </motion.header>
  );
}


