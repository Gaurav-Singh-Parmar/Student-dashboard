"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Rocket,
  Code,
  Database,
} from "lucide-react";

const icons = {
  BookOpen,
  Rocket,
  Code,
  Database,
};

type Props = {
  title: string;
  progress: number;
  iconName: string;
};

export default function CourseCard({
  title,
  progress,
  iconName,
}: Props) {

      const Icon =
    icons[iconName as keyof typeof icons] ||
    BookOpen;
  return (
    <motion.article
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
     className="
rounded-3xl
border
border-zinc-800
bg-zinc-900
p-5
transition-all
duration-300
hover:border-zinc-600
hover:shadow-[0_0_30px_rgba(255,255,255,0.08)]
"
    >
      <Icon className="mb-4" />

      <h3 className="font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-sm text-zinc-400">
        {progress}% Complete
      </p>

      <section className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-800">
        <motion.section
          initial={{ width: 0 }}
          animate={{
            width: `${progress}%`,
          }}
          transition={{
            duration: 1,
          }}
          className="h-full rounded-full bg-white"
        />
      </section>
    </motion.article>
  );
}