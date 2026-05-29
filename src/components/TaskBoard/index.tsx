import { useEffect, useState } from "react";

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [pendingTasks, setPendingTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchTasks() {
    setLoading(true);

    const response = await fetch("/api/tasks");
    const data = await response.json();

    setTasks(data);

    const completed = data.filter(
      (task: any) => task.status === "completed"
    );

    const pending = data.filter(
      (task: any) => task.status === "pending"
    );

    setCompletedTasks(completed);
    setPendingTasks(pending);

    setLoading(false);
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    if (search.trim() === "") {
      setFilteredTasks(tasks);
    } else {
      const filtered = tasks.filter((task: any) =>
        task.title.toLowerCase().includes(search.toLowerCase())
      );

      setFilteredTasks(filtered);
    }
  }, [search, tasks]);

  return (
    <div>
      <h1>Task Dashboard</h1>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks"
      />

      {loading && <p>Loading...</p>}

      <div>
        <h2>Completed: {completedTasks.length}</h2>
        <h2>Pending: {pendingTasks.length}</h2>
      </div>

      {filteredTasks.map((task: any) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.status}</p>
        </div>
      ))}
    </div>
  );
}