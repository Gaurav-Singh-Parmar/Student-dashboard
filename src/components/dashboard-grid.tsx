import HeroTile from "./hero-tile";
import ActivityTile from "./activity-tile";
import CourseCard from "./course-card";
import { Course } from "@/types/course";

type Props = {
  courses: Course[];
};

export default function DashboardGrid({
  courses,
}: Props) {
  return (
    <section className="grid flex-1 gap-6 p-6 md:grid-cols-2 xl:grid-cols-3">
      <HeroTile />

      <ActivityTile />

      {courses.map((course) => (
       <CourseCard
  key={course.id}
  title={course.title}
  progress={course.progress}
  iconName={course.icon_name}
/>
      ))}
    </section>
  );
}