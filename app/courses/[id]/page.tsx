import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { revalidatePath } from "next/cache";

export default async function CourseManagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const course = await prisma.course.findUnique({
    where: { id },
    include: { lessons: true },
  });

  if (!course) return <p className="p-6">Course not found</p>;

  /* ================= SERVER ACTION ================= */
  async function togglePublish() {
    "use server";

    await prisma.course.update({
      where: { id },
      data: {
        published: !course.published,
      },
    });

    revalidatePath(`/dashboard/courses/${id}`);
  }

  return (
    <div className="max-w-4xl mx-auto p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            {course.title}
          </h1>

          <p className="text-muted-foreground">
            {course.description}
          </p>

          {/* ✅ STATUS BADGE */}
          <span
            className={`inline-block mt-2 text-xs px-2 py-1 rounded ${
              course.published
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {course.published ? "Published" : "Draft"}
          </span>
        </div>

        {/* ✅ PUBLISH BUTTON */}
        <form action={togglePublish}>
          <Button
            type="submit"
            variant={course.published ? "destructive" : "default"}
          >
            {course.published ? "Unpublish" : "Publish"}
          </Button>
        </form>
      </div>

      {/* LESSONS */}
      <h2 className="text-xl font-semibold mb-4">
        Lessons
      </h2>

      <div className="space-y-4">
        {course.lessons.length === 0 ? (
          <p className="text-muted-foreground">
            No lessons yet
          </p>
        ) : (
          course.lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="border rounded p-4"
            >
              <h3 className="font-medium">
                {lesson.title}
              </h3>

              <p className="text-sm text-muted-foreground mt-1">
                {lesson.summary || "No summary yet"}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}