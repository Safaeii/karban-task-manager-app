
import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiCheck, FiMonitor } from "react-icons/fi";

type Theme = "light" | "dark";

const themes = [
  {
    id: "light" as const,
    title: "حالت روشن",
    description: "ظاهر روشن و ساده برای استفاده روزانه",
    icon: FiSun,
    preview: "bg-[#F1F5F9]",
    previewCard: "bg-white",
    previewAccent: "bg-[#319D96]",
  },
  {
    id: "dark" as const,
    title: "حالت تاریک",
    description: "ظاهر تاریک برای محیط‌های کم‌نور",
    icon: FiMoon,
    preview: "bg-[#102D3B]",
    previewCard: "bg-[#183B4B]",
    previewAccent: "bg-[#49D6C8]",
  },
];

function AppearanceSettings() {
  const [theme, setTheme] = useState<Theme>(() => {
    return localStorage.getItem("karban-theme") === "light"
      ? "light"
      : "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    localStorage.setItem("karban-theme", theme);
  }, [theme]);

  return (
    <div className="space-y-7" dir="rtl">
      <div>
        <div className="flex items-center gap-2">
          <FiMonitor className="text-[#49D6C8]" size={20} />
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            ظاهر برنامه
          </h2>
        </div>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          حالت نمایش مورد علاقه خود را انتخاب کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {themes.map((item) => {
          const Icon = item.icon;
          const isActive = theme === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTheme(item.id)}
              aria-pressed={isActive}
              className={`group relative rounded-2xl border p-4 text-right transition-all duration-200 ${
                isActive
                  ? "border-[#49D6C8]/50 bg-[#49D6C8]/[0.07]"
                  : "border-[var(--border-color)] bg-[var(--surface)] hover:bg-[var(--surface-secondary)]"
              }`}
            >
              {isActive && (
                <span className="absolute left-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-[#49D6C8] text-[#102D3B]">
                  <FiCheck size={14} />
                </span>
              )}

              <div
                className={`mb-5 h-28 overflow-hidden rounded-xl border border-black/10 p-3 ${item.preview}`}
              >
                <div className="flex h-full gap-2">
                  <div
                    className={`w-1/4 rounded-lg ${item.previewCard} opacity-80`}
                  />

                  <div className="flex flex-1 flex-col gap-2">
                    <div className={`h-3 w-2/3 rounded ${item.previewCard}`} />

                    <div className="flex flex-1 gap-2">
                      <div className={`flex-1 rounded-lg ${item.previewCard}`} />
                      <div className={`flex-1 rounded-lg ${item.previewCard}`} />
                    </div>

                    <div className={`h-2 w-1/2 rounded ${item.previewAccent}`} />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    isActive
                      ? "bg-[#49D6C8]/15 text-[#319D96] dark:text-[#49D6C8]"
                      : "bg-[var(--surface-secondary)] text-[var(--text-secondary)]"
                  }`}
                >
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </div>

              {isActive && (
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#319D96] dark:text-[#70E8DC]">
                  <FiCheck size={14} />
                  تم انتخاب شده
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#49D6C8]/10 text-[#319D96] dark:text-[#49D6C8]">
          <FiCheck size={18} />
        </div>

        <p className="text-sm text-[var(--text-secondary)]">
          انتخاب شما به‌صورت خودکار ذخیره می‌شود.
        </p>
      </div>
    </div>
  );
}

export default AppearanceSettings;
