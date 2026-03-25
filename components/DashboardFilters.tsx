"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function DashboardFilters() {
  const router = useRouter();
  const params = useSearchParams();

  const search = params.get("search") || "";
  const filter = params.get("filter") || "all";

  function updateParams(newSearch: string, newFilter: string) {
    const query = new URLSearchParams();

    if (newSearch) query.set("search", newSearch);
    if (newFilter !== "all") query.set("filter", newFilter);

    router.push(`/dashboard?${query.toString()}`);
  }

  return (
    <div className="flex gap-4">
      
      {/* SEARCH */}
      <Input
        placeholder="Search courses..."
        defaultValue={search}
        onChange={(e) =>
          updateParams(e.target.value, filter)
        }
      />

      {/* FILTER */}
      <Select
        defaultValue={filter}
        onValueChange={(value) =>
          updateParams(search, value)
        }
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Filter" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          <SelectItem value="published">Published</SelectItem>
          <SelectItem value="unpublished">Unpublished</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}