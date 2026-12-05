
import type { Tag } from "../types/tag";

const STORAGE_KEY = "karban_tags";

function getStoredTags(): Tag[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveTags(tags: Tag[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tags));
}

function createId() {
  return crypto.randomUUID();
}

// دریافت برچسب‌ها
export async function getTags(userId: string): Promise<Tag[]> {
  return getStoredTags()
    .filter((tag) => tag.userId === userId)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() -
        new Date(b.createdAt).getTime()
    );
}

// ایجاد برچسب
export async function createTag(
  userId: string,
  tag: { name: string; color: string }
): Promise<Tag> {
  const newTag: Tag = {
    id: createId(),
    userId,
    ...tag,
    createdAt: new Date().toISOString(),
  };

  const tags = getStoredTags();
  saveTags([...tags, newTag]);

  return newTag;
}

// ویرایش برچسب
export async function updateTag(
  tagId: string,
  userId: string,
  tag: { name: string; color: string }
): Promise<Tag> {
  const tags = getStoredTags();

  const index = tags.findIndex(
    (item) => item.id === tagId && item.userId === userId
  );

  if (index === -1) {
    throw new Error("برچسب پیدا نشد.");
  }

  tags[index] = {
    ...tags[index],
    ...tag,
  };

  saveTags(tags);

  return tags[index];
}

// حذف برچسب
export async function deleteTag(
  tagId: string,
  userId: string
): Promise<void> {
  const tags = getStoredTags();

  saveTags(
    tags.filter(
      (tag) => !(tag.id === tagId && tag.userId === userId)
    )
  );
}
