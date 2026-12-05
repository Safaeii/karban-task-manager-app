
import {  FiInfo, FiShield } from "react-icons/fi";

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#26364A]">
          امنیت و حریم خصوصی
        </h2>

        <p className="mt-2 text-sm text-[#8493A5]">
          اطلاعات مربوط به نحوه ذخیره‌سازی داده‌های شما.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-[#F8FAFC] p-4">
        <FiShield className="mt-1 text-[#7DA9D8]" size={22} />

        <div>
          <p className="font-medium text-[#26364A]">
            ذخیره‌سازی محلی اطلاعات
          </p>

          <p className="mt-1 text-sm leading-7 text-[#8493A5]">
            اطلاعات وظایف، دسته‌بندی‌ها، برچسب‌ها و پروفایل شما
            در حافظه مرورگر دستگاه ذخیره می‌شوند.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#E8EEF5] p-4">
        <FiInfo className="mt-1 shrink-0 text-[#7DA9D8]" size={20} />

        <div>
          <p className="font-medium text-[#26364A]">
            نکات مهم
          </p>

          <ul className="mt-2 space-y-2 text-sm leading-7 text-[#8493A5]">
            <li>
              اطلاعات فقط در همین مرورگر و دستگاه در دسترس هستند.
            </li>
            <li>
              با پاک کردن داده‌های مرورگر ممکن است اطلاعات برنامه حذف شوند.
            </li>
            <li>
              در نسخه فعلی نیازی به ساخت حساب یا رمز عبور ندارید.
            </li>
            <li>
              اطلاعات بین دستگاه‌های مختلف همگام‌سازی نمی‌شوند.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SecuritySettings;
