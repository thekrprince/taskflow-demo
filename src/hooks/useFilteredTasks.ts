import { useMemo } from "react";
import type { Task } from "../types/types";

export function useFilteredTasks(tasks: Task[], searchQuery: string) {
  return useMemo(() => {
    if (!searchQuery.trim()) {
      return tasks;
    }

    return tasks.filter((task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tasks, searchQuery]);
}
