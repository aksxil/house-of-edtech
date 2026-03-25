"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import AISummaryButton from "./AISummaryButton";

export default function LessonCard({ lesson }: any) {
  const router = useRouter();

  async function deleteLesson() {
    const confirmDelete = confirm("Delete this lesson?");
    if (!confirmDelete) return;

    await fetch(`/api/lessons/${lesson.id}`, {
      method: "DELETE",
      credentials: "include",
    });

    router.refresh();
  }

  return (
    <div className="border p-4 rounded relative">
      <h3 className="font-semibold">{lesson.title}</h3>
      <p className="text-sm mb-2">{lesson.content}</p>

      {lesson.summary && (
        <pre className="bg-muted p-2 rounded text-sm">
          {lesson.summary}
        </pre>
      )}

      <div className="flex gap-2 mt-2">
        <AISummaryButton lessonId={lesson.id} />

        <Button
          variant="destructive"
          size="sm"
          onClick={deleteLesson}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}