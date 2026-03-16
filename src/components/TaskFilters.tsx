export type FilterType = "all" | "active" | "completed";

interface TaskFiltersProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters: { value: FilterType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

const TaskFilters = ({ filter, onFilterChange }: TaskFiltersProps) => {
  return (
    <div className="flex gap-1 bg-[#292724] p-1 rounded-xl">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filter === f.value
              ? "bg-[#21201E] text-muted-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
};

export default TaskFilters;
