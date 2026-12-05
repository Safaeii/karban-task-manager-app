
import type { Category } from "../types/category";

const STORAGE_KEY = "karban_categories";

// دسته‌بندی‌های پیش‌فرض
const defaultCategories = [
  {
    name: "کار و شغل",
    color: "#7DA9D8",
    icon: "briefcase",
  },
  {
    name: "آموزش و یادگیری",
    color: "#9B8AD8",
    icon: "book-open",
  },
  {
    name: "سلامتی و ورزش",
    color: "#70B58A",
    icon: "heart-pulse",
  },
  {
    name: "مالی",
    color: "#E5B65C",
    icon: "wallet",
  },
  {
    name: "کارهای شخصی",
    color: "#D58BA8",
    icon: "user",
  },
];

function getStoredCategories(): Category[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCategories(categories: Category[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
}

function createId() {
  return crypto.randomUUID();
}

// دریافت دسته‌بندی‌ها
export async function getCategories(
  userId: string
): Promise<Category[]> {
  return getStoredCategories()
    .filter((category) => category.userId === userId)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() -
        new Date(b.createdAt).getTime()
    );
}

// ایجاد دسته‌بندی
export async function createCategory(
  userId: string,
  category: {
    name: string;
    color: string;
    icon: string;
  }
): Promise<Category> {
  const newCategory: Category = {
    id: createId(),
    userId,
    ...category,
    createdAt: new Date().toISOString(),
  };

  const categories = getStoredCategories();
  saveCategories([...categories, newCategory]);

  return newCategory;
}

// ویرایش دسته‌بندی
export async function updateCategory(
  categoryId: string,
  userId: string,
  category: {
    name: string;
    color: string;
    icon: string;
  }
): Promise<Category> {
  const categories = getStoredCategories();

  const index = categories.findIndex(
    (item) => item.id === categoryId && item.userId === userId
  );

  if (index === -1) {
    throw new Error("دسته‌بندی پیدا نشد.");
  }

  categories[index] = {
    ...categories[index],
    ...category,
  };

  saveCategories(categories);

  return categories[index];
}

// حذف دسته‌بندی
export async function deleteCategory(
  categoryId: string,
  userId: string
): Promise<void> {
  const categories = getStoredCategories();

  saveCategories(
    categories.filter(
      (category) =>
        !(category.id === categoryId && category.userId === userId)
    )
  );
}

// ایجاد دسته‌بندی‌های پیش‌فرض بدون تکرار
export async function ensureDefaultCategories(
  userId: string
): Promise<void> {
  const categories = getStoredCategories();

  const existingNames = new Set(
    categories
      .filter((category) => category.userId === userId)
      .map((category) => category.name)
  );

  const missingCategories = defaultCategories
    .filter((category) => !existingNames.has(category.name))
    .map((category) => ({
      id: createId(),
      userId,
      ...category,
      createdAt: new Date().toISOString(),
    }));

  if (missingCategories.length === 0) return;

  saveCategories([...categories, ...missingCategories]);
}
