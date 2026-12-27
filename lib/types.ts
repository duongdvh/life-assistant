export type Section = "overview" | "tasks" | "goals" | "habits" | "memories" | "assistant";

export type Task = {
  id: string;
  title: string;
  due_date: string | null;
  priority: "low" | "normal" | "high";
  completed_at: string | null;
  created_at: string;
};

export type Goal = {
  id: string;
  title: string;
  progress: number;
  target_date: string | null;
  created_at: string;
};

export type Habit = { id: string; title: string; created_at: string };
export type Memory = { id: string; content: string; created_at: string };
export type ChatMessage = { role: "user" | "assistant"; content: string };

export type WorkspaceData = {
  tasks: Task[];
  goals: Goal[];
  habits: Habit[];
  checkedHabitIds: string[];
  memories: Memory[];
};
