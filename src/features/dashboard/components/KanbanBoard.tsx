
import {
  DndContext,
  useDraggable,
  useDroppable,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";

import { CSS } from "@dnd-kit/utilities";
import { FiTrash2, FiEdit2, FiInbox } from "react-icons/fi";

import type { Task, TaskStatus } from "../../tasks/types/task";

const columns: { id: TaskStatus; title: string }[] = [
  { id: "todo", title: "انجام‌نشده" },
  { id: "in-progress", title: "در حال انجام" },
  { id: "done", title: "انجام‌شده" },
];

function DraggableTaskCard({
  task,
  onDelete,
  onEdit,
}: {
  task: Task;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
  };

  const priorityStyles = {
    high: "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300",
    medium: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    low: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="
        touch-none cursor-grab rounded-xl
        border border-[var(--border-color)]
        bg-[var(--surface)]
        p-4 shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[var(--color-accent)]
        hover:shadow-lg
        active:cursor-grabbing
      "
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 break-words text-sm font-bold leading-6 text-[var(--text-primary)]">
          {task.title}
        </h3>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              onEdit(task);
            }}
            className="rounded-lg p-2 text-[var(--color-accent)] transition hover:bg-[var(--surface-secondary)]"
            aria-label="ویرایش وظیفه"
            title="ویرایش وظیفه"
          >
            <FiEdit2 size={16} />
          </button>

          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              onDelete(task.id);
            }}
            className="rounded-lg p-2 text-red-600 transition hover:bg-red-500/10 hover:text-red-700 dark:text-red-300 dark:hover:text-red-200"
            aria-label="حذف وظیفه"
            title="حذف وظیفه"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>

      <p className="mt-2 break-words text-xs leading-6 text-[var(--text-secondary)]">
        {task.description || "بدون توضیحات"}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3">
        <span className="text-xs text-[var(--text-secondary)]">
          اولویت:
        </span>

        <span
          className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
            priorityStyles[task.priority]
          }`}
        >
          {task.priority === "high"
            ? "زیاد"
            : task.priority === "medium"
              ? "متوسط"
              : "کم"}
        </span>
      </div>
    </div>
  );
}

function DroppableColumn({
  id,
  title,
  tasks,
  onDelete,
  onEdit,
}: {
  id: TaskStatus;
  title: string;
  tasks: Task[];
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  const columnColors = {
    todo: "#8ABBD0",
    "in-progress": "#70E8DC",
    done: "#49D6C8",
  };

  return (
    <div
      ref={setNodeRef}
      className={`
        min-h-[320px] min-w-0 rounded-2xl border p-3
        backdrop-blur-[3px] transition-all duration-300 sm:p-4
        ${
          isOver
            ? "border-[var(--color-accent)] bg-[var(--surface-secondary)]"
            : "border-[var(--border-color)] bg-[var(--surface-secondary)]"
        }
      `}
    >
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{
              backgroundColor: columnColors[id],
              boxShadow: `0 0 10px ${columnColors[id]}80`,
            }}
          />

          <h2 className="truncate text-sm font-bold text-[var(--text-primary)] sm:text-base">
            {title}
          </h2>
        </div>

        <span className="rounded-lg border border-[var(--border-color)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)]">
          {tasks.length.toLocaleString("fa-IR")}
        </span>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <DraggableTaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}

        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] py-8">
            <FiInbox className="mb-2 text-2xl text-[var(--text-secondary)]" />

            <p className="text-xs text-[var(--text-secondary)]">
              وظیفه‌ای وجود ندارد
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

interface KanbanBoardProps {
  tasks: Task[];
  onStatusChange: (
    taskId: string,
    status: TaskStatus
  ) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

function KanbanBoard({
  tasks,
  onStatusChange,
  onDelete,
  onEdit,
}: KanbanBoardProps) {
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 8,
      },
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    const taskId = String(active.id);
    const newStatus = String(over.id) as TaskStatus;

    const task = tasks.find(
      (item) => item.id === taskId
    );

    if (!task || task.status === newStatus) return;

    onStatusChange(taskId, newStatus);
  }

  return (
    <DndContext
      sensors={sensors}
      onDragEnd={handleDragEnd}
    >
      <div
        dir="rtl"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3 lg:gap-5"
      >
        {columns.map((column) => (
          <DroppableColumn
            key={column.id}
            id={column.id}
            title={column.title}
            tasks={tasks.filter(
              (task) => task.status === column.id
            )}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </DndContext>
  );
}

export default KanbanBoard;
