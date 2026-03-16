import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList } from "lucide-react";
import TaskInput from "@/components/TaskInput";
import TaskItem, { type Task, type Category, CATEGORIES } from "@/components/TaskItem";
import TaskStats from "@/components/TaskStats";
import TaskFilters, { type FilterType } from "@/components/TaskFilters";

const INITIAL_TASKS: Task[] = [
  { id: "1", title: "Design the landing page", completed: true, priority: "high", category: "Work", createdAt: new Date() },
  { id: "2", title: "Set up project repository", completed: true, priority: "medium", category: "Work", createdAt: new Date() },
  { id: "3", title: "Write API documentation", completed: false, priority: "high", category: "Learning", createdAt: new Date() },
  { id: "4", title: "Review pull requests", completed: false, priority: "low", category: "Work", createdAt: new Date() },
];

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [filter, setFilter] = useState<FilterType>("all");
  const [categoryFilter, setCategoryFilter] = useState<Category | "all">("all");

  const addTask = (title: string, priority: "high" | "medium" | "low", category?: Category) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      priority,
      category,
      createdAt: new Date(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = useMemo(() => {
    let result = tasks;
    switch (filter) {
      case "active":
        result = result.filter((t) => !t.completed);
        break;
      case "completed":
        result = result.filter((t) => t.completed);
        break;
    }
    if (categoryFilter !== "all") {
      result = result.filter((t) => t.category === categoryFilter);
    }
    return result;
  }, [tasks, filter, categoryFilter]);

  return (
    <div className="min-h-screen bg-[#21201E] text-[#21201E]/90\">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-10"
        >
          <div className="p-3 rounded-2xl bg-[#21201E]">
            <ClipboardList size={32} className="text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">
              Task Manager
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Stay organized, get things done.
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <TaskStats tasks={tasks} />
        </motion.div>

        {/* Input */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <TaskInput onAdd={addTask} />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4"
        >
          <TaskFilters filter={filter} onFilterChange={setFilter} />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-6 flex gap-2 flex-wrap"
        >
          <button
            onClick={() => setCategoryFilter("all")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              categoryFilter === "all"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                categoryFilter === c
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16 text-muted-foreground"
              >
                <ClipboardList size={48} className="mx-auto mb-4 opacity-30" />
                <p className="text-lg font-display">No tasks here</p>
                <p className="text-sm mt-1">Add a task above to get started</p>
              </motion.div>
            ) : (
              filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Index;
