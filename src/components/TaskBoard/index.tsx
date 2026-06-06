import { useState } from "react";
import { useTasks, useFilteredTasks, useTaskStats } from "../../hooks";
import type { Task } from "../../types/types";

export default function TaskBoard() {
  const [search, setSearch] = useState("");
  const { tasks, loading, error } = useTasks();
  const filteredTasks = useFilteredTasks(tasks, search);
  const { completed: completedTasks, pending: pendingTasks } =
    useTaskStats(tasks);

  const renderTaskCard = (task: Task) => (
    <div key={task.id}>
      <h3>{task.title}</h3>
      <p>{task.status}</p>
    </div>
  );

  return (
    <div>
      <h1>Task Dashboard</h1>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks"
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {!loading && !error && (
        <>
          <div>
            <h2>Completed: {completedTasks.length}</h2>
            <h2>Pending: {pendingTasks.length}</h2>
          </div>

          {filteredTasks.map(renderTaskCard)}
        </>
      )}
    </div>
  );
}