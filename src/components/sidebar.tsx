"use client";

import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
  Menu,
} from "lucide-react";

import { motion } from "framer-motion";
import { useState } from "react";

const items = [
  {
    id: "home",
    label: "Home",
    icon: Home,
  },
  {
    id: "courses",
    label: "Courses",
    icon: BookOpen,
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");
  const [collapsed, setCollapsed] =
    useState(false);

  return (
    <nav
      className={`hidden md:flex min-h-screen flex-col border-r border-zinc-800 bg-zinc-950 p-4 transition-all duration-300 ${
        collapsed ? "w-20" : "w-56"
      }`}
    >
      <button
  title="Toggle Sidebar"
  aria-label="Toggle Sidebar"
  onClick={() =>
    setCollapsed(!collapsed)
  }
className="mb-8 flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl bg-zinc-900 transition-colors hover:bg-zinc-800"
>
        <Menu className="h-5 w-5 text-white" />
      </button>

      <section className="flex flex-col gap-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
           <button
  key={item.id}
  title={item.label}
  aria-label={item.label}
  onClick={() =>
    setActive(item.id)
  }
  className="relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-xl p-3 text-left transition-colors hover:bg-zinc-900"
>
              {active === item.id && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-xl bg-zinc-800"
                />
              )}

              <Icon className="relative z-10 h-5 w-5 text-white" />

              {!collapsed && (
                <span className="relative z-10 text-sm text-white">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </section>
    </nav>
  );
}