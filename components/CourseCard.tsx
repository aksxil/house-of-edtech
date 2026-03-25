"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CourseCard({ course }: any) {
  const router = useRouter();

  async function deleteCourse(e: any) {
    e.stopPropagation(); // prevent navigation

    const confirmDelete = confirm("Delete this course?");
    if (!confirmDelete) return;

    await fetch(`/api/courses/${course.id}`, {
      method: "DELETE",
      credentials: "include",
    });

    router.refresh();
  }

  return (
    <Card className="hover:shadow-lg transition relative">
      <Link href={`/dashboard/courses/${course.id}`}>
        <CardHeader>
          <CardTitle>{course.title}</CardTitle>
          <CardDescription>{course.description}</CardDescription>
        </CardHeader>
      </Link>

      {/* Delete Button */}
      <div className="absolute top-2 right-2">
        <Button
          variant="destructive"
          size="sm"
          onClick={deleteCourse}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
}