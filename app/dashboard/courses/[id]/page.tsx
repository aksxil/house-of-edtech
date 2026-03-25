"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import LessonCard from "@/components/LessonCard";
import CreateLessonForm from "@/components/CreateLessonForm";

export default function CoursePage() {
  const { id } = useParams();
  const router = useRouter();

  const [course, setCourse] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetch(`/api/courses`)
      .then(res => res.json())
      .then(data => {
        const c = data.find((c: any) => c.id === id);
        setCourse(c);
        setTitle(c.title);
        setDescription(c.description);
      });
  }, [id]);

  async function updateCourse() {
    await fetch(`/api/courses/${id}`, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

    alert("Updated!");
    router.refresh();
  }

  if (!course) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">

      {/* EDIT COURSE */}
      <h1 className="text-2xl font-bold mb-4">Edit Course</h1>

      <div className="space-y-3 mb-6">
        <Input value={title} onChange={e => setTitle(e.target.value)} />
        <Textarea value={description} onChange={e => setDescription(e.target.value)} />
        <Button onClick={updateCourse}>Update Course</Button>
      </div>

      {/* LESSONS */}
      <CreateLessonForm courseId={id} />

      <div className="space-y-4 mt-6">
        {course.lessons?.map((lesson: any) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}