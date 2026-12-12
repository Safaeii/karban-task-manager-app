
import type { Comment } from "../types/comment";

const STORAGE_KEY = "karban-daily-image-comments";

export function getComments(): Comment[] {
  try {
    const savedComments = localStorage.getItem(STORAGE_KEY);

    if (!savedComments) return [];

    const parsed: unknown = JSON.parse(savedComments);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is Comment =>
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.message === "string" &&
        typeof item.createdAt === "string"
    );
  } catch {
    return [];
  }
}

export function saveComments(comments: Comment[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

export function addComment(
  name: string,
  message: string
): Comment {
  const comment: Comment = {
    id: crypto.randomUUID(),
    name: name.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  const comments = getComments();

  saveComments([comment, ...comments]);

  return comment;
}

export function deleteComment(id: string): void {
  const comments = getComments();

  saveComments(comments.filter((comment) => comment.id !== id));
}
