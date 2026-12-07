
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiSearch,
  FiBell,
  FiUser,
  FiClock,
  FiTarget,
  FiTrendingUp,
  FiZap,
  FiUsers,
  FiBookOpen,
  FiPhone,
} from "react-icons/fi";

type HeaderProps = {
  onMenuClick?: () => void;
};

const featureItems = [
  { title: "مدیریت وظایف", icon: FiTarget, soon: false },
  { title: "مدیریت زمان", icon: FiClock, soon: false },
  { title: "پیگیری اهداف", icon: FiTrendingUp, soon: false },
  { title: "گزارش عملکرد", icon: FiBookOpen, soon: false },
  { title: "بهره‌وری شخصی", icon: FiZap, soon: false },
  { title: "مدیریت تیمی", icon: FiUsers, soon: true },
];

function Header({ onMenuClick }: HeaderProps) {
  const location = useLocation();

  const isDashboard = [
    "/dashboard",
    "/tasks",
    "/calendar",
    "/goals",
    "/reminders",
    "/reports",
    "/categories",
    "/tags",
    "/settings",
  ].some(
    (path) =>
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const username = "کاربر";

  return (
    <header className="relative z-50 border-b border-white/10 bg-[#203B50] text-white shadow-lg shadow-[#203B50]/10">
      <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        <div className="flex shrink-0 items-center gap-3">
          {isDashboard && (
            <button
              onClick={onMenuClick}
              className="rounded-xl p-2 text-white transition hover:bg-white/10 md:hidden"
              aria-label="باز کردن سایدبار"
            >
              <FiMenu size={22} />
            </button>
          )}

          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#49A6A0] text-xl font-black text-white">
              ک
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight">کاربان</h1>
              <p className="hidden text-[10px] text-[#B8CDD2] sm:block">
                مدیریت هوشمند کارها
              </p>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          <Link
            to="/"
            className="whitespace-nowrap text-sm text-[#DCEBED] transition hover:text-[#49A6A0]"
          >
            صفحه اصلی
          </Link>

          <div className="relative">
            <button
              onClick={() => setIsFeaturesOpen((prev) => !prev)}
              className="flex items-center gap-1 whitespace-nowrap text-sm text-[#DCEBED] transition hover:text-[#49A6A0]"
            >
              امکانات
              <FiChevronDown
                className={`transition-transform ${isFeaturesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isFeaturesOpen && (
              <div className="absolute right-0 top-10 w-60 overflow-hidden rounded-2xl border border-white/10 bg-[#183B4B]/95 p-2 text-white shadow-xl backdrop-blur-xl">
                {featureItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 ${
                        item.soon
                          ? "cursor-not-allowed opacity-50"
                          : "transition hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="text-[#49A6A0]" size={17} />
                        <span className="text-sm font-medium">{item.title}</span>
                      </div>
                      {item.soon && (
                        <span className="text-[10px] text-[#8296A1]">
                          به‌زودی
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap text-sm text-[#8296A1]">
            <FiBookOpen size={15} />
            <span>راهنمای استفاده</span>
            <span className="text-[10px] text-[#49A6A0]">به‌زودی</span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap text-sm text-[#8296A1]">
            <FiBookOpen size={15} />
            <span>وبلاگ و مقالات</span>
            <span className="text-[10px] text-[#49A6A0]">به‌زودی</span>
          </div>

          <Link
            to="/about"
            className="whitespace-nowrap text-sm text-[#DCEBED] transition hover:text-[#49A6A0]"
          >
            درباره ما
          </Link>

          <div className="flex items-center gap-1 whitespace-nowrap text-sm text-[#8296A1]">
            <FiPhone size={15} />
            <span>تماس با ما</span>
            <span className="text-[10px] text-[#49A6A0]">به‌زودی</span>
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            disabled
            title="جست‌وجو به‌زودی"
            className="hidden rounded-xl p-2 text-[#C2D2D9] transition hover:bg-white/10 sm:block"
          >
            <FiSearch size={19} />
          </button>

          <button
            disabled
            title="اعلان‌ها به‌زودی"
            className="hidden rounded-xl p-2 text-[#C2D2D9] transition hover:bg-white/10 sm:block"
          >
            <FiBell size={19} />
          </button>

          <div className="relative">
            <button
              onClick={() => setIsProfileOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-2 py-2 transition hover:bg-white/15 sm:px-3"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#49A6A0]">
                <FiUser size={17} />
              </div>
              <span className="hidden max-w-24 truncate text-sm sm:block">
                {username}
              </span>
              <FiChevronDown className="hidden sm:block" size={15} />
            </button>

            {isProfileOpen && (
              <div className="absolute left-0 top-12 w-44 overflow-hidden rounded-xl border border-white/10 bg-[#183B4B]/95 p-2 text-white shadow-xl backdrop-blur-xl">
                <Link
                  to="/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-[#D5E7EC] transition hover:bg-white/10 hover:text-[#49D6C8]"
                >
                  تنظیمات حساب
                </Link>

                <Link
                  to="/dashboard"
                  onClick={() => setIsProfileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-[#D5E7EC] transition hover:bg-white/10 hover:text-[#49D6C8]"
                >
                  ورود به پنل
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="rounded-xl p-2 text-white transition hover:bg-white/10 lg:hidden"
            aria-label="منوی موبایل"
          >
            {isMobileMenuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#203B50] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl px-4 py-3 text-sm transition hover:bg-white/10"
            >
              صفحه اصلی
            </Link>

            <button
              onClick={() => setIsFeaturesOpen((prev) => !prev)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm transition hover:bg-white/10"
            >
              امکانات
              <FiChevronDown
                className={`transition-transform ${isFeaturesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isFeaturesOpen && (
              <div className="mr-4 border-r border-[#49A6A0] pr-3">
                {featureItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-lg px-3 py-3 text-sm text-[#DCEBED]"
                    >
                      <span className="flex items-center gap-2">
                        <Icon size={16} />
                        {item.title}
                      </span>
                      {item.soon && (
                        <span className="text-[10px] text-[#49A6A0]">
                          به‌زودی
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="rounded-xl px-4 py-3 text-sm text-[#8296A1]">
              راهنمای استفاده — به‌زودی
            </div>
            <div className="rounded-xl px-4 py-3 text-sm text-[#8296A1]">
              وبلاگ و مقالات — به‌زودی
            </div>

            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl px-4 py-3 text-sm transition hover:bg-white/10"
            >
              درباره ما
            </Link>

            <div className="rounded-xl px-4 py-3 text-sm text-[#8296A1]">
              تماس با ما — به‌زودی
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;