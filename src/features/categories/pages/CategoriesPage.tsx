import { useEffect, useState } from "react";

import { useAuthContext } from "../../auth/hooks/useAuthContext";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../api/categoriesApi";

import { getTasks } from "../../api/tasksApi";

import type { Category } from "../types/category";
import type { Task } from "../../tasks/types/task";

import CategoryCard from "../components/CategoryCard";
import CreateCategoryForm from "../components/CreateCategoryForm";

import {
  FiPlus,
  FiSearch,
  FiFolder,
  FiLayers,
} from "react-icons/fi";

function CategoriesPage() {
  const { user } = useAuthContext();

  const [categories, setCategories] = useState<Category[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  const [loading, setLoading] = useState(false);
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<Category | null>(null);
  const [search, setSearch] = useState("");

  // دریافت دسته‌بندی‌ها و وظایف
  useEffect(() => {
    if (!user?.id) return;

    const userId = user.id;
    let isActive = true;

    async function loadData() {
      try {
        setLoading(true);

        const [categoriesData, tasksData] = await Promise.all([
          getCategories(userId),
          getTasks(userId),
        ]);

        if (!isActive) return;

        setCategories(categoriesData);
        setTasks(tasksData);
        setLoadedUserId(userId);
      } catch (error) {
        if (isActive) {
          console.error("Error loading categories:", error);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isActive = false;
    };
  }, [user?.id]);

  // افزودن دسته‌بندی
  async function handleCreateCategory(data: {
    name: string;
    color: string;
    icon: string;
  }) {
    if (!user?.id) return;

    try {
      const newCategory = await createCategory(user.id, data);

      setCategories((prev) => [...prev, newCategory]);
      setShowForm(false);
    } catch (error) {
      console.error("Error creating category:", error);
    }
  }

  // ویرایش دسته‌بندی
  async function handleUpdateCategory(
    categoryId: string,
    data: {
      name: string;
      color: string;
      icon: string;
    }
  ) {
    if (!user?.id) return;

    try {
      const updatedCategory = await updateCategory(
        categoryId,
        user.id,
        data
      );

      setCategories((prev) =>
        prev.map((category) =>
          category.id === categoryId ? updatedCategory : category
        )
      );

      setEditingCategory(null);
      setShowForm(false);
    } catch (error) {
      console.error("Error updating category:", error);
    }
  }

  // حذف دسته‌بندی
  async function handleDeleteCategory(categoryId: string) {
    if (!user?.id) return;

    const confirmed = window.confirm(
      "آیا از حذف این دسته‌بندی مطمئن هستید؟"
    );

    if (!confirmed) return;

    try {
      await deleteCategory(categoryId, user.id);

      setCategories((prev) =>
        prev.filter((category) => category.id !== categoryId)
      );

      setTasks((prev) =>
        prev.map((task) =>
          task.categoryId === categoryId
            ? { ...task, categoryId: null }
            : task
        )
      );
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  }

  // جست‌وجوی دسته‌بندی‌ها
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  // محاسبه تعداد وظایف هر دسته‌بندی
  function getCategoryTaskCount(categoryId: string) {
    return tasks.filter(
      (task) => task.categoryId === categoryId
    ).length;
  }

  return (
    <main
      dir="rtl"
      className="space-y-6 text-[var(--text-primary)]"
    >
      {/* عنوان صفحه */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] sm:p-6">
        <div className="absolute right-0 top-0 h-full w-1 bg-[var(--color-accent)]" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
              <FiLayers size={22} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                دسته‌بندی‌ها
              </h1>

              <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
                وظایف خودت رو بر اساس دسته‌بندی مدیریت کن.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingCategory(null);
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-bold text-[#102D3B] transition hover:opacity-85"
          >
            <FiPlus size={18} />
            افزودن دسته‌بندی
          </button>
        </div>
      </div>

      {/* فرم افزودن و ویرایش */}
      {showForm && (
        <CreateCategoryForm
          initialCategory={editingCategory}
          onSubmit={(data) => {
            if (editingCategory) {
              handleUpdateCategory(editingCategory.id, data);
            } else {
              handleCreateCategory(data);
            }
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingCategory(null);
          }}
        />
      )}

      {/* جست‌وجو و تعداد دسته‌بندی‌ها */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 backdrop-blur-[3px] transition focus-within:border-[var(--color-accent)]/50">
          <FiSearch
            className="shrink-0 text-[var(--color-accent)]"
            size={18}
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جست‌وجوی دسته‌بندی..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]"
          />
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3">
          <FiFolder
            className="text-[var(--color-accent)]"
            size={17}
          />

          <span className="text-xs text-[var(--text-secondary)]">
            تعداد دسته‌بندی‌ها:
          </span>

          <span className="text-sm font-bold text-[var(--text-primary)]">
            {categories.length.toLocaleString("fa-IR")}
          </span>
        </div>
      </div>

      {/* نمایش دسته‌بندی‌ها */}
      {!user?.id || loadedUserId !== user.id || loading ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] py-14">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-color)] border-t-[var(--color-accent)]" />

          <p className="text-sm text-[var(--text-secondary)]">
            در حال دریافت دسته‌بندی‌ها...
          </p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--surface)] py-14">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
            <FiFolder size={26} />
          </div>

          <p className="font-bold text-[var(--text-primary)]">
            دسته‌بندی‌ای پیدا نشد
          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            می‌تونی یک دسته‌بندی جدید ایجاد کنی.
          </p>

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-4 text-xs font-medium text-[var(--color-accent)] transition hover:opacity-75"
            >
              پاک کردن جست‌وجو
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              همه دسته‌بندی‌ها
            </h2>

            <span className="text-xs text-[var(--text-secondary)]">
              {filteredCategories.length.toLocaleString("fa-IR")} نتیجه
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                taskCount={getCategoryTaskCount(category.id)}
                onEdit={(category) => {
                  setEditingCategory(category);
                  setShowForm(true);
                }}
                onDelete={handleDeleteCategory}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default CategoriesPage;