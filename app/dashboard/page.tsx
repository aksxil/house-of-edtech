import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import LogoutButton from "@/components/LogoutButton";
import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import DashboardFilters from "@/components/DashboardFilters";

type Props = {
  searchParams: Promise<{
    search?: string;
    filter?: string;
  }>;
};

export default async function DashboardPage({ searchParams }: Props) {
  const cookieStore = await cookies();
  if (!cookieStore.get("token")) redirect("/login");

  const { search = "", filter = "all" } = await searchParams;

  /* ================= QUERY BUILD ================= */
  const courses = await prisma.course.findMany({
    where: {
      AND: [
        search
          ? {
              title: {
                contains: search,
                mode: "insensitive",
              },
            }
          : {},
        filter === "published"
          ? { published: true }
          : filter === "unpublished"
          ? { published: false }
          : {},
      ],
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto p-6">
      
      {/* HEADER */}
      <div className="flex justify-between mb-6 items-center">
        <h1 className="text-3xl font-bold">
          Instructor Dashboard
        </h1>
        <LogoutButton />
      </div>

      {/* CREATE BUTTON */}
      <Link href="/dashboard/courses/new">
        <Button className="mb-6">+ Create Course</Button>
      </Link>

      {/* 🔍 SEARCH + FILTER UI */}
      <DashboardFilters />

      {/* COURSES */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-6">
        {courses.length === 0 ? (
          <p>No courses found</p>
        ) : (
          courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))
        )}
      </div>
    </div>
  );
}