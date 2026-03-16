import { motion } from "framer-motion";
import { Check, Trash2, GripVertical } from "lucide-react";

export const CATEGORIES = ["Work", "Personal", "Health", "Finance", "Learning"] as const;
export type Category = (typeof CATEGORIES)[number];

const categoryColorMap: Record<Category, string> = {
  Work: "bg-tag-work",
  Personal: "bg-tag-personal",
  Health: "bg-tag-health",
  Finance: "bg-tag-finance",
  Learning: "bg-tag-learning",
};

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: "high" | "medium" | "low";
  category?: Category;
  createdAt: Date;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityColors: Record<string, string> = {
  high: "bg-task-high",
  medium: "bg-task-medium",
  low: "bg-task-low",
};

const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.25 }}
      className={`group flex items-center gap-4 px-5 py-4 rounded-xl bg-[#21201E]  border border-border shadow-sm hover:shadow-md transition-all ${
        task.completed ? "opacity-60" : ""
      }`}
    >
      <GripVertical size={16} className="text-muted-foreground opacity-0 group-hover:opacity-50 transition-opacity cursor-grab" />
      
      <div className={`w-2 h-2 rounded-full ${priorityColors[task.priority]}`} />

      <button
        onClick={() => onToggle(task.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
          task.completed
            ? "bg-task-complete border-task-complete animate-check-bounce"
            : "border-border hover:border-primary"
        }`}
      >
        {task.completed && <Check size={14} className="text-primary-foreground" />}
      </button>

      <div className="flex-1 flex items-center gap-2 min-w-0">
        <span
          className={`text-base font-sans transition-all truncate ${
            task.completed
              ? "line-through text-muted-foreground"
              : "text-white"
          }`}
        >
          {task.title}
        </span>
        {task.category && (
          <span
            className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[11px] font-medium  ${categoryColorMap[task.category]}`}
          >
            {task.category}
          </span>
        )}
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
      >
        <Trash2 size={16} />
      </button>
    </motion.div>
  );
};

export default TaskItem;
