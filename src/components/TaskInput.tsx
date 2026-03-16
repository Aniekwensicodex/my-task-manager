import { useState } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORIES, type Category } from "./TaskItem";

interface TaskInputProps {
  onAdd: (title: string, priority: "high" | "medium" | "low", category?: Category) => void;
}

const TaskInput = ({ onAdd }: TaskInputProps) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");
  const [category, setCategory] = useState<Category | "">("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), priority, category || undefined);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 items-center flex-wrap">
      <div className="flex-1 min-w-[200px]">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full px-5 py-4 rounded-xl bg-[#21201E] border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring font-sans text-base shadow-sm transition-shadow focus:shadow-md"
        />
      </div>
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as "high" | "medium" | "low")}
        className="px-4 py-4 rounded-xl bg-[#21201E] border border-border text-white font-sans text-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
      >
        <option value="high">🔴 High</option>
        <option value="medium">🟡 Medium</option>
        <option value="low">🟢 Low</option>
      </select>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value as Category | "")}
        className="px-4 py-4 rounded-xl bg-[#21201E] border border-border text-white font-sans text-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
      >
        <option value="">📁 Category</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        className="p-4 rounded-xl bg-primary text-primary-foreground shadow-md hover:shadow-lg transition-shadow"
      >
        <Plus size={22} />
      </motion.button>
    </form>
  );
};

export default TaskInput;
