import type { Task } from "./TaskItem";

interface TaskStatsProps {
  tasks: Task[];
}

const TaskStats = ({ tasks }: TaskStatsProps) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-[#21201E] border border-border rounded-xl p-4 text-center">
        <p className="text-3xl font-display font-bold text-white">{total}</p>
        <p className="text-sm text-muted-foreground mt-1">Total</p>
      </div>
      <div className="bg-[#21201E] border border-border rounded-xl p-4 text-center">
        <p className="text-3xl font-display font-bold text-task-pending">{pending}</p>
        <p className="text-sm text-muted-foreground mt-1">Pending</p>
      </div>
      <div className="bg-[#21201E] border border-border rounded-xl p-4 text-center">
        <p className="text-3xl font-display font-bold text-task-complete">{completed}</p>
        <p className="text-sm text-muted-foreground mt-1">Done</p>
      </div>
      {total > 0 && (
        <div className="col-span-3">
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-task-complete rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">{percentage}% complete</p>
        </div>
      )}
    </div>
  );
};

export default TaskStats;
