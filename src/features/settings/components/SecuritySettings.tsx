
import { FiInfo, FiShield, FiLock, FiCheckCircle } from "react-icons/fi";

function SecuritySettings() {
  return (
    <div className="space-y-6" dir="rtl">

      {/* عنوان */}
      <div>
        <div className="flex items-center gap-2">
          <FiShield size={20} className="text-[#49D6C8]" />

          <h2 className="text-lg font-bold text-white">
            امنیت و حریم خصوصی
          </h2>
        </div>

        <p className="mt-2 text-sm text-[#91AEBB]">
          اطلاعات مربوط به نحوه ذخیره‌سازی داده‌های شما.
        </p>
      </div>

      {/* ذخیره‌سازی اطلاعات */}
      <div className="relative overflow-hidden rounded-2xl border border-[#49D6C8]/15 bg-[#49D6C8]/[0.045] p-5">
        <div className="absolute left-0 top-0 h-full w-1 bg-[#49D6C8]/60" />

        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#49D6C8]/20 bg-[#49D6C8]/10 text-[#49D6C8]">
            <FiLock size={22} />
          </div>

          <div className="min-w-0">
            <p className="font-semibold text-white">
              ذخیره‌سازی محلی اطلاعات
            </p>

            <p className="mt-2 text-sm leading-7 text-[#A9C0CA]">
              اطلاعات وظایف، دسته‌بندی‌ها، برچسب‌ها و پروفایل شما
              در حافظه مرورگر دستگاه ذخیره می‌شوند.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#49D6C8]/15 bg-[#49D6C8]/[0.07] px-3 py-1.5 text-xs font-medium text-[#70D5CB]">
              <FiCheckCircle size={14} />
              ذخیره‌سازی محلی فعال است
            </div>
          </div>
        </div>
      </div>

      {/* نکات مهم */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8ABBD0]/10 text-[#8ABBD0]">
            <FiInfo size={21} />
          </div>

          <p className="font-semibold text-white">
            نکات مهم
          </p>
        </div>

        <ul className="mt-5 space-y-4">
          <li className="flex items-start gap-3 text-sm leading-7 text-[#A9C0CA]">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#49D6C8]" />
            اطلاعات فقط در همین مرورگر و دستگاه در دسترس هستند.
          </li>

          <li className="flex items-start gap-3 text-sm leading-7 text-[#A9C0CA]">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#49D6C8]" />
            با پاک کردن داده‌های مرورگر ممکن است اطلاعات برنامه حذف شوند.
          </li>

          <li className="flex items-start gap-3 text-sm leading-7 text-[#A9C0CA]">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#49D6C8]" />
            در نسخه فعلی نیازی به ساخت حساب یا رمز عبور ندارید.
          </li>

          <li className="flex items-start gap-3 text-sm leading-7 text-[#A9C0CA]">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#49D6C8]" />
            اطلاعات بین دستگاه‌های مختلف همگام‌سازی نمی‌شوند.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SecuritySettings;
