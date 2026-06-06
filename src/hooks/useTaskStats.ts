import { useMemo } from "react";
import type { Task } from "../types/types";

export interface TaskStats {
  completed: Task[];
  pending: Task[];
}

export function useTaskStats(tasks: Task[]): TaskStats {
  return useMemo(() => {
    return {
      completed: tasks.filter((task) => task.status === "completed"),
      pending: tasks.filter((task) => task.status === "pending"),
    };
  }, [tasks]);
}
