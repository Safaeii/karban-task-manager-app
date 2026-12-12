
import { useState, type FormEvent } from "react";
import {
  FiMessageCircle,
  FiSend,
  FiTrash2,
  FiUser,
} from "react-icons/fi";

import type { Comment } from "../types/comment";
import {
  addComment,
  deleteComment,
  getComments,
} from "../services/commentService";

function CommentsSection() {
  const [comments, setComments] = useState<Comment[]>(getComments);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !message.trim()) return;

    const newComment = addComment(name, message);

    setComments((previous) => [newComment, ...previous]);
    setMessage("");
  };

  const handleDelete = (id: string) => {
    deleteComment(id);

    setComments((previous) =>
      previous.filter((comment) => comment.id !== id)
    );
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const inputClass =
    "w-full rounded-xl border border-[var(--border-color)] bg-[var(--app-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--color-accent)]";

  return (
    <section
      dir="rtl"
      className="mt-10 rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-lg sm:p-8"
    >
      <div className="mb-7 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
            <FiMessageCircle size={23} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              نظرات کاربران
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              دیدگاهت رو درباره تصویر امروز بنویس.
            </p>
          </div>
        </div>

        <span className="rounded-xl border border-[var(--border-color)] px-3 py-2 text-sm text-[var(--text-secondary)]">
          {comments.length} نظر
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
            نام شما
          </label>

          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="نام خود را وارد کنید"
            maxLength={40}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
            متن نظر
          </label>

          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="نظرت درباره این تصویر چیه؟"
            rows={4}
            maxLength={1000}
            className={`${inputClass} resize-y`}
            required
          />

          <p className="mt-1 text-left text-xs text-[var(--text-secondary)]">
            {message.length}/1000
          </p>
        </div>

        <button
          type="submit"
          disabled={!name.trim() || !message.trim()}
          className="flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 font-bold text-[#102D3B] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiSend size={17} />
          ثبت نظر
        </button>
      </form>

      <div className="my-7 border-t border-[var(--border-color)]" />

      <div className="space-y-4">
        {comments.length === 0 ? (
          <div className="py-10 text-center">
            <FiMessageCircle
              size={35}
              className="mx-auto mb-3 text-[var(--text-secondary)]"
            />

            <p className="font-medium text-[var(--text-primary)]">
              هنوز نظری ثبت نشده
            </p>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              اولین نفری باش که نظرت رو می‌نویسه!
            </p>
          </div>
        ) : (
          comments.map((comment) => (
            <article
              key={comment.id}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--app-bg)] p-4 sm:p-5"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                    <FiUser size={19} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-[var(--text-primary)]">
                      {comment.name}
                    </h3>

                    <time
                      dateTime={comment.createdAt}
                      className="text-xs text-[var(--text-secondary)]"
                    >
                      {formatDate(comment.createdAt)}
                    </time>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(comment.id)}
                  aria-label="حذف نظر"
                  title="حذف نظر"
                  className="shrink-0 rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-red-500/10 hover:text-red-500"
                >
                  <FiTrash2 size={17} />
                </button>
              </div>

              <p className="whitespace-pre-wrap break-words text-sm leading-8 text-[var(--text-primary)]">
                {comment.message}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default CommentsSection;
