"use client";

import { Home, BookOpen, BarChart3, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const items = [
  { id: "home", icon: Home },
  { id: "courses", icon: BookOpen },
  { id: "analytics", icon: BarChart3 },
  { id: "settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");

  return (
    <nav className="flex min-h-screen w-20 flex-col items-center gap-4 border-r border-zinc-800 bg-zinc-950 py-6">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="relative flex h-12 w-12 items-center justify-center"
          >
            {active === item.id && (
              <motion.span
                layoutId="active-nav"
                className="absolute inset-0 rounded-xl bg-zinc-800"
              />
            )}

            <Icon className="relative z-10 h-5 w-5 text-white" />
          </button>
        );
      })}
    </nav>
  );
}