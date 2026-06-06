export interface Task {
  id: string | number;
  title: string;
  status: "pending" | "completed";
}
