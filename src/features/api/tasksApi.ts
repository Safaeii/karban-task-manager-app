
import type {
  Task,
  TaskPriority,
  TaskStatus,
} from "../tasks/types/task";

const STORAGE_KEY = "karban_tasks";

function getStoredTasks(): (Task & { userId: string })[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks: (Task & { userId: string })[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createId() {
  return crypto.randomUUID();
}

// دریافت وظایف کاربر
export async function getTasks(userId: string): Promise<Task[]> {
  return getStoredTasks()
    .filter((task) => task.userId === userId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .map(({ userId: _userId, ...task }) => task);
}

// تغییر وضعیت وظیفه
export async function updateTaskStatus(
  taskId: string,
  userId: string,
  status: TaskStatus
): Promise<void> {
  const tasks = getStoredTasks();

  const updatedTasks = tasks.map((task) =>
    task.id === taskId && task.userId === userId
      ? { ...task, status }
      : task
  );

  saveTasks(updatedTasks);
}

// ایجاد وظیفه
export async function createTask(
  userId: string,
  task: {
    title: string;
    description: string;
    priority: TaskPriority;
    categoryId: string | null;
  }
): Promise<Task> {
  const newTask: Task & { userId: string } = {
    id: createId(),
    userId,
    title: task.title,
    description: task.description,
    priority: task.priority,
    categoryId: task.categoryId,
    status: "todo",
    createdAt: new Date().toISOString(),
  };

  const tasks = getStoredTasks();
  saveTasks([...tasks, newTask]);

  const { userId: _userId, ...result } = newTask;
  return result;
}

// ویرایش وظیفه
export async function updateTask(
  taskId: string,
  userId: string,
  task: {
    title: string;
    description: string;
    priority: TaskPriority;
    categoryId: string | null;
  }
): Promise<Task> {
  const tasks = getStoredTasks();

  const index = tasks.findIndex(
    (item) => item.id === taskId && item.userId === userId
  );

  if (index === -1) {
    throw new Error("وظیفه پیدا نشد.");
  }

  tasks[index] = {
    ...tasks[index],
    ...task,
  };

  saveTasks(tasks);

  const { userId: _userId, ...result } = tasks[index];
  return result;
}

// حذف وظیفه
export async function deleteTask(
  taskId: string,
  userId: string
): Promise<void> {
  const tasks = getStoredTasks();

  saveTasks(
    tasks.filter(
      (task) => !(task.id === taskId && task.userId === userId)
    )
  );
}
