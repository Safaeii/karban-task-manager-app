
import { useState } from "react";
import {
  FiUser,
  FiMonitor,
  FiShield,
  FiSettings,
} from "react-icons/fi";

import ProfileSettings from "../components/ProfileSettings";
import AppearanceSettings from "../components/AppearanceSettings";
import SecuritySettings from "../components/SecuritySettings";

type SettingsTab = "profile" | "appearance" | "security";

function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  const tabs = [
    {
      id: "profile" as const,
      title: "حساب کاربری",
      description: "اطلاعات شخصی",
      icon: FiUser,
    },
    {
      id: "appearance" as const,
      title: "ظاهر برنامه",
      description: "شخصی‌سازی محیط",
      icon: FiMonitor,
    },
    {
      id: "security" as const,
      title: "امنیت حساب",
      description: "رمز عبور و امنیت",
      icon: FiShield,
    },
  ];

  return (
    <main dir="rtl" className="space-y-6">

      {/* عنوان صفحه */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#49D6C8]/10 text-[#49D6C8]">
            <FiSettings size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              تنظیمات
            </h1>

            <p className="mt-1 text-sm text-[#91AEBB]">
              حساب کاربری و تنظیمات برنامه خود را مدیریت کنید.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">

        {/* منوی تنظیمات */}
        <aside className="h-fit rounded-2xl border border-white/10 bg-white/[0.035] p-3 backdrop-blur-[3px]">
          <div className="mb-3 px-3 pt-2">
            <p className="text-xs font-semibold text-[#829EAA]">
              بخش‌های تنظیمات
            </p>
          </div>

          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-right transition-all duration-200 ${
                    isActive
                      ? "border-[#49D6C8]/20 bg-[#49D6C8]/[0.10] text-[#70E8DC]"
                      : "border-transparent text-[#A9C0CA] hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? "bg-[#49D6C8]/15 text-[#49D6C8]"
                        : "bg-white/[0.045] text-[#91AEBB] group-hover:text-[#70D5CB]"
                    }`}
                  >
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">
                      {tab.title}
                    </p>

                    <p
                      className={`mt-1 text-xs ${
                        isActive
                          ? "text-[#70D5CB]/75"
                          : "text-[#829EAA]"
                      }`}
                    >
                      {tab.description}
                    </p>
                  </div>

                  {isActive && (
                    <div className="h-2 w-2 shrink-0 rounded-full bg-[#49D6C8] shadow-[0_0_8px_#49D6C8]" />
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* محتوای تنظیمات */}
        <section className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] sm:p-7">
          {activeTab === "profile" && <ProfileSettings />}

          {activeTab === "appearance" && <AppearanceSettings />}

          {activeTab === "security" && <SecuritySettings />}
        </section>
      </div>
    </main>
  );
}

export default SettingsPage;
