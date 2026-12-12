import { useEffect, useState } from "react";

import { FiPlus, FiSearch, FiTag } from "react-icons/fi";

import { useAuthContext } from "../../auth/hooks/useAuthContext";

import {
  getTags,
  createTag,
  updateTag,
  deleteTag,
} from "../api/tagsApi";

import type { Tag } from "../types/tag";

import TagCard from "../components/TagCard";
import CreateTagForm from "../components/CreateTagForm";

function TagsPage() {
  const { user } = useAuthContext();

  const [tags, setTags] = useState<Tag[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);

  const loading =
    Boolean(user?.id) && loadedUserId !== (user?.id ?? null);

  // دریافت برچسب‌ها
  useEffect(() => {
    if (!user?.id) return;

    const userId = user.id;
    let isActive = true;

    async function loadTags() {
      try {
        const data = await getTags(userId);

        if (!isActive) return;

        setTags(data);
      } catch (error) {
        if (isActive) {
          console.error("Error loading tags:", error);
        }
      } finally {
        if (isActive) {
          setLoadedUserId(userId);
        }
      }
    }

    void loadTags();

    return () => {
      isActive = false;
    };
  }, [user?.id]);

  // ایجاد برچسب
  async function handleCreateTag(data: {
    name: string;
    color: string;
  }) {
    if (!user?.id) return;

    const userId = user.id;

    try {
      const newTag = await createTag(userId, data);

      setTags((prev) => [...prev, newTag]);
      setShowForm(false);
    } catch (error) {
      console.error("Error creating tag:", error);
      alert("ایجاد برچسب با مشکل مواجه شد. نام برچسب تکراری نباشد.");
    }
  }

  // ویرایش برچسب
  async function handleUpdateTag(data: {
    name: string;
    color: string;
  }) {
    if (!user?.id || !editingTag) return;

    const userId = user.id;

    try {
      const updatedTag = await updateTag(
        editingTag.id,
        userId,
        data
      );

      setTags((prev) =>
        prev.map((tag) =>
          tag.id === updatedTag.id ? updatedTag : tag
        )
      );

      setEditingTag(null);
      setShowForm(false);
    } catch (error) {
      console.error("Error updating tag:", error);
      alert("ویرایش برچسب با مشکل مواجه شد.");
    }
  }

  // حذف برچسب
  async function handleDeleteTag(tagId: string) {
    if (!user?.id) return;

    const userId = user.id;

    const confirmed = window.confirm(
      "آیا از حذف این برچسب مطمئن هستید؟"
    );

    if (!confirmed) return;

    try {
      await deleteTag(tagId, userId);

      setTags((prev) =>
        prev.filter((tag) => tag.id !== tagId)
      );
    } catch (error) {
      console.error("Error deleting tag:", error);
      alert("حذف برچسب با مشکل مواجه شد.");
    }
  }

  // جست‌وجوی برچسب‌ها
  const filteredTags = tags.filter((tag) =>
    tag.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <main
      dir="rtl"
      className="space-y-6 text-[var(--text-primary)] transition-colors duration-300"
    >
      {/* عنوان صفحه */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
              <FiTag size={20} />
            </div>

            <h1 className="text-2xl font-bold text-[var(--text-primary)]">
              برچسب‌ها
            </h1>
          </div>

          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            برچسب‌های وظایف خود را مدیریت و دسته‌بندی کنید.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingTag(null);
            setShowForm(true);
          }}
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#102D3B] transition hover:brightness-110 active:scale-[0.98]"
        >
          <FiPlus size={18} />
          افزودن برچسب
        </button>
      </div>

      {/* فرم افزودن و ویرایش */}
      {showForm && (
        <CreateTagForm
          key={editingTag?.id ?? "new"}
          initialTag={editingTag}
          onSubmit={
            editingTag ? handleUpdateTag : handleCreateTag
          }
          onCancel={() => {
            setShowForm(false);
            setEditingTag(null);
          }}
        />
      )}

      {/* جست‌وجو */}
      <div className="relative">
        <FiSearch
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
          size={19}
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="جست‌وجوی برچسب..."
          className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface)] py-3.5 pr-12 pl-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--color-accent)]/50 focus:ring-2 focus:ring-[var(--color-accent)]/10"
        />
      </div>

      {/* تعداد برچسب‌ها */}
      {!loading && user?.id && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-[var(--text-secondary)]">
            همه برچسب‌ها
          </p>

          <span className="rounded-lg border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 px-3 py-1 text-xs font-medium text-[var(--color-accent)]">
            {filteredTags.length.toLocaleString("fa-IR")} برچسب
          </span>
        </div>
      )}

      {/* لیست برچسب‌ها */}
      {loading ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-accent)]/20 border-t-[var(--color-accent)]" />

          <p className="text-sm text-[var(--text-secondary)]">
            در حال دریافت برچسب‌ها...
          </p>
        </div>
      ) : !user?.id ? (
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] py-16 text-center">
          <FiTag
            size={38}
            className="mx-auto text-[var(--text-secondary)]"
          />

          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            برای مشاهده برچسب‌ها وارد حساب کاربری شوید.
          </p>
        </div>
      ) : filteredTags.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--surface)] px-5 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
            <FiTag size={30} />
          </div>

          <h3 className="mt-5 font-bold text-[var(--text-primary)]">
            {search
              ? "برچسبی پیدا نشد"
              : "هنوز برچسبی ایجاد نکرده‌اید"}
          </h3>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {search
              ? "عبارت جست‌وجو را تغییر دهید."
              : "برای شروع، اولین برچسب خود را بسازید."}
          </p>

          {!search && (
            <button
              type="button"
              onClick={() => {
                setEditingTag(null);
                setShowForm(true);
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[#102D3B] transition hover:brightness-110"
            >
              <FiPlus size={17} />
              ساخت اولین برچسب
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredTags.map((tag) => (
            <TagCard
              key={tag.id}
              tag={tag}
              taskCount={0}
              onEdit={(selectedTag) => {
                setEditingTag(selectedTag);
                setShowForm(true);
              }}
              onDelete={handleDeleteTag}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default TagsPage;