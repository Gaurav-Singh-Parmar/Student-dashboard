"use client";

import HeroTile from "./hero-tile";
import ActivityTile from "./activity-tile";
import CourseCard from "./course-card";
import { Course } from "@/types/course";
import { motion } from "framer-motion";

type Props = {
  courses: Course[];
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

export default function DashboardGrid({
  courses,
}: Props) {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid flex-1 gap-6 p-6 md:grid-cols-2 xl:grid-cols-3"
    >
      <motion.section
        variants={itemVariants}
        className="md:col-span-2"
      >
        <HeroTile />
      </motion.section>

      <motion.section variants={itemVariants}>
        <ActivityTile />
      </motion.section>

      {courses.map((course) => (
        <motion.section
          key={course.id}
          variants={itemVariants}
        >
          <CourseCard
            title={course.title}
            progress={course.progress}
            iconName={course.icon_name}
          />
        </motion.section>
      ))}
    </motion.section>
  );
}