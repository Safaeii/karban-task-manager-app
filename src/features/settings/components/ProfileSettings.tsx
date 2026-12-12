import { useState, type FormEvent } from "react";
import {
  FiUser,
  FiMail,
  FiSave,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import { useAuthContext } from "../../auth/hooks/useAuthContext";
import type { Profile } from "../../auth/types/types";

function ProfileSettings() {
  const { user, profile, updateProfile } = useAuthContext();

  const [firstName, setFirstName] = useState(
    profile?.first_name ?? ""
  );

  const [lastName, setLastName] = useState(
    profile?.last_name ?? ""
  );

  const [username, setUsername] = useState(
    profile?.username ?? ""
  );

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!user?.id) {
      setErrorMessage("کاربر وارد حساب کاربری نشده است.");
      return;
    }

    setSaving(true);
    setMessage("");
    setErrorMessage("");

    try {
      const updatedProfile: Profile = {
        id: user.id,
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        username: username.trim(),
        created_at: profile?.created_at ?? new Date().toISOString(),
      };

      updateProfile(updatedProfile);

      setMessage("اطلاعات پروفایل با موفقیت ذخیره شد.");
    } catch (error) {
      console.error("Profile update error:", error);
      setErrorMessage("ذخیره اطلاعات با مشکل مواجه شد.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--color-accent)]/60 focus:ring-2 focus:ring-[var(--color-accent)]/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-[var(--text-primary)]";

  return (
    <div className="space-y-6 text-[var(--text-primary)]" dir="rtl">

      {/* عنوان */}
      <div>
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          اطلاعات حساب کاربری
        </h2>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          اطلاعات شخصی خود را مشاهده و ویرایش کنید.
        </p>
      </div>

      {/* آواتار و اطلاعات کاربر */}
      <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
          <FiUser size={27} />
        </div>

        <div className="min-w-0">
          <p className="truncate font-bold text-[var(--text-primary)]">
            {firstName || "کاربر"} {lastName}
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            حساب کاربری کاربان
          </p>
        </div>

        <div className="mr-auto rounded-lg border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-300">
          فعال
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* نام */}
        <div>
          <label className={labelClass}>
            نام
          </label>

          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="نام خود را وارد کنید"
            className={inputClass}
            required
          />
        </div>

        {/* نام خانوادگی */}
        <div>
          <label className={labelClass}>
            نام خانوادگی
          </label>

          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="نام خانوادگی خود را وارد کنید"
            className={inputClass}
            required
          />
        </div>

        {/* نام کاربری */}
        <div>
          <label className={labelClass}>
            نام کاربری
          </label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="نام کاربری خود را وارد کنید"
            className={inputClass}
            required
          />
        </div>

        {/* ایمیل */}
        <div>
          <label className={labelClass}>
            ایمیل
          </label>

          <div className="relative">
            <FiMail
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              size={17}
            />

            <input
              type="email"
              value={user?.email ?? ""}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] py-3 pr-11 pl-4 text-sm text-[var(--text-secondary)] outline-none"
            />
          </div>

          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            حساب محلی است و ایمیل واقعی ثبت نشده است.
          </p>
        </div>

        {/* پیام موفقیت */}
        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] p-3 text-sm text-emerald-600 dark:text-emerald-300">
            <FiCheckCircle size={18} className="shrink-0" />
            {message}
          </div>
        )}

        {/* پیام خطا */}
        {errorMessage && (
          <div className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.07] p-3 text-sm text-red-600 dark:text-red-300">
            <FiAlertCircle size={18} className="shrink-0" />
            {errorMessage}
          </div>
        )}

        {/* دکمه ذخیره */}
        <div className="flex justify-start border-t border-[var(--border-color)] pt-5">
          <button
            type="submit"
            disabled={saving || !user?.id}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[#102D3B] transition hover:opacity-85 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <FiSave size={18} />
            {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProfileSettings;