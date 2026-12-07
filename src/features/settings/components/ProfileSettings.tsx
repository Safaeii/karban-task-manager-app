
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
    "w-full rounded-xl border border-white/10 bg-[#102D3B]/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#829EAA] focus:border-[#49D6C8]/50 focus:ring-2 focus:ring-[#49D6C8]/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-[#C3D5DC]";

  return (
    <div className="space-y-6" dir="rtl">

      {/* عنوان */}
      <div>
        <h2 className="text-lg font-bold text-white">
          اطلاعات حساب کاربری
        </h2>

        <p className="mt-2 text-sm text-[#91AEBB]">
          اطلاعات شخصی خود را مشاهده و ویرایش کنید.
        </p>
      </div>

      {/* آواتار و اطلاعات کاربر */}
      <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#49D6C8]/20 bg-[#49D6C8]/10 text-[#49D6C8]">
          <FiUser size={27} />
        </div>

        <div className="min-w-0">
          <p className="truncate font-bold text-white">
            {firstName || "کاربر"} {lastName}
          </p>

          <p className="mt-1 text-sm text-[#91AEBB]">
            حساب کاربری کاربان
          </p>
        </div>

        <div className="mr-auto rounded-lg border border-[#49D6C8]/15 bg-[#49D6C8]/[0.07] px-3 py-1.5 text-xs font-medium text-[#70D5CB]">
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
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#829EAA]"
              size={17}
            />

            <input
              type="email"
              value={user?.email ?? ""}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-white/10 bg-white/[0.025] py-3 pr-11 pl-4 text-sm text-[#829EAA] outline-none"
            />
          </div>

          <p className="mt-2 text-xs text-[#829EAA]">
            حساب محلی است و ایمیل واقعی ثبت نشده است.
          </p>
        </div>

        {/* پیام موفقیت */}
        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-sm text-emerald-300">
            <FiCheckCircle size={18} className="shrink-0" />
            {message}
          </div>
        )}

        {/* پیام خطا */}
        {errorMessage && (
          <div className="flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-3 text-sm text-red-300">
            <FiAlertCircle size={18} className="shrink-0" />
            {errorMessage}
          </div>
        )}

        {/* دکمه ذخیره */}
        <div className="flex justify-start border-t border-white/[0.08] pt-5">
          <button
            type="submit"
            disabled={saving || !user?.id}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#49AFA8] px-6 py-3 text-sm font-semibold text-[#102D3B] transition hover:bg-[#70D5CB] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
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
