"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8"
    >
      <h1 className="text-4xl font-bold">
        Welcome back, Gaurav 👋
      </h1>

      <p className="mt-4 text-zinc-400">
        Learning Streak: 12 Days 🔥
      </p>
    </motion.section>
  );
}
