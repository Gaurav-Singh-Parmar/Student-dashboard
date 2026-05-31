import Sidebar from "@/components/sidebar";
import DashboardGrid from "@/components/dashboard-grid";
import { supabase } from "@/lib/supabase";
import { Course } from "@/types/course";

export default async function Home() {
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at");
  
  // console.log("COURSES DATA:", data);

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p>{error.message}</p>
      </main>
    );
  }

  const courses = data as Course[];

  return (
    <main className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <DashboardGrid courses={courses} />
    </main>
  );
}