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
  FiBookOpen,
  FiImage,
  FiCalendar,
} from "react-icons/fi";

type HeaderProps = {
  onMenuClick?: () => void;
};

const featureItems = [
  { title: "مدیریت وظایف", icon: FiTarget },
  { title: "مدیریت زمان", icon: FiClock },
  { title: "پیگیری اهداف", icon: FiTrendingUp },
  { title: "گزارش عملکرد", icon: FiBookOpen },
  { title: "بهره‌وری شخصی", icon: FiZap },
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
  const [isDailyImageOpen, setIsDailyImageOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const username = "کاربر";

  const navLinkClass =
    "whitespace-nowrap text-sm text-[var(--text-primary)] transition hover:text-[var(--color-accent)]";

  const dropdownClass =
    "absolute z-50 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-2 text-[var(--text-primary)] shadow-xl";

  const mobileLinkClass =
    "rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] transition hover:bg-[var(--surface-secondary)]";

  return (
    <header className="   sticky top-0 z-50 w-full لهrelative z-50 border-b border-[var(--border-color)] bg-[var(--surface-secondary)] text-[var(--text-primary)] shadow-sm transition-colors duration-300">
      <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-3">
          {isDashboard && (
            <button
              onClick={onMenuClick}
              className="rounded-xl p-2 text-[var(--text-primary)] transition hover:bg-[var(--surface)] md:hidden"
              aria-label="باز کردن سایدبار"
            >
              <FiMenu size={22} />
            </button>
          )}

          <Link to="/dashboard" className="flex items-center gap-2">
       <div className="flex h-20 w-30 items-center justify-center">
  <img
    src={`${import.meta.env.BASE_URL}images/karban-logo.png`}
    alt="Karban Logo"
    className="h-full w-full rounded-xl object-contain"
  />
</div>
            <div>
              <h1 className="text-xl font-black tracking-tight">کاربان</h1>
              <p className="hidden text-[10px] text-[var(--text-secondary)] sm:block">
                مدیریت هوشمند کارها
              </p>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          <Link to="/" className={navLinkClass}>
            صفحه اصلی
          </Link>

          {/* امکانات */}
          <div className="relative">
            <button
              onClick={() => {
                setIsFeaturesOpen((prev) => !prev);
                setIsDailyImageOpen(false);
              }}
              className="flex items-center gap-1 whitespace-nowrap text-sm text-[var(--text-primary)] transition hover:text-[var(--color-accent)]"
            >
              امکانات
              <FiChevronDown
                className={`transition-transform ${
                  isFeaturesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isFeaturesOpen && (
              <div className={`${dropdownClass} right-0 top-10 w-60`}>
                {featureItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-[var(--surface-secondary)]"
                    >
                      <Icon
                        className="text-[var(--color-accent)]"
                        size={17}
                      />
                      <span className="text-sm font-medium">
                        {item.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* تصویر روز */}
          <div className="relative">
            <button
              onClick={() => {
                setIsDailyImageOpen((prev) => !prev);
                setIsFeaturesOpen(false);
              }}
              className="flex items-center gap-1 whitespace-nowrap text-sm text-[var(--text-primary)] transition hover:text-[var(--color-accent)]"
            >
              <FiImage size={16} />
              تصویر روز
              <FiChevronDown
                className={`transition-transform ${
                  isDailyImageOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isDailyImageOpen && (
              <div className={`${dropdownClass} right-0 top-10 w-60`}>
                <Link
                  to="/daily-image"
                  onClick={() => setIsDailyImageOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-[var(--surface-secondary)]"
                >
                  <FiCalendar
                    size={18}
                    className="text-[var(--color-accent)]"
                  />
                  <span className="text-sm font-medium">
                    مشاهده تصویر امروز
                  </span>
                </Link>
              </div>
            )}
          </div>

          <Link to="/about" className={navLinkClass}>
            درباره ما
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            disabled
            title="جست‌وجو"
            className="hidden rounded-xl p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface)] sm:block"
          >
            <FiSearch size={19} />
          </button>

          <button
            disabled
            title="اعلان‌ها"
            className="hidden rounded-xl p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface)] sm:block"
          >
            <FiBell size={19} />
          </button>

          <div className="relative">
            <button
              onClick={() => setIsProfileOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-2 py-2 transition hover:bg-[var(--surface-secondary)] sm:px-3"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent)] text-[#102D3B]">
                <FiUser size={17} />
              </div>

              <span className="hidden max-w-24 truncate text-sm sm:block">
                {username}
              </span>

              <FiChevronDown className="hidden sm:block" size={15} />
            </button>

            {isProfileOpen && (
              <div className={`${dropdownClass} left-0 top-12 w-44`}>
                <Link
                  to="/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm transition hover:bg-[var(--surface-secondary)] hover:text-[var(--color-accent)]"
                >
                  تنظیمات حساب
                </Link>

                <Link
                  to="/dashboard"
                  onClick={() => setIsProfileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm transition hover:bg-[var(--surface-secondary)] hover:text-[var(--color-accent)]"
                >
                  ورود به پنل
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="rounded-xl p-2 text-[var(--text-primary)] transition hover:bg-[var(--surface)] lg:hidden"
            aria-label="منوی موبایل"
          >
            {isMobileMenuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-[var(--border-color)] bg-[var(--surface-secondary)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={mobileLinkClass}
            >
              صفحه اصلی
            </Link>

            <button
              onClick={() => setIsFeaturesOpen((prev) => !prev)}
              className={`${mobileLinkClass} flex items-center justify-between`}
            >
              امکانات
              <FiChevronDown
                className={`transition-transform ${
                  isFeaturesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isFeaturesOpen && (
              <div className="mr-4 border-r border-[var(--color-accent)] pr-3">
                {featureItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm text-[var(--text-primary)]"
                    >
                      <Icon size={16} />
                      {item.title}
                    </div>
                  );
                })}
              </div>
            )}

            <button
              onClick={() => setIsDailyImageOpen((prev) => !prev)}
              className={`${mobileLinkClass} flex items-center justify-between`}
            >
              <span className="flex items-center gap-2">
                <FiImage size={17} />
                تصویر روز
              </span>

              <FiChevronDown
                className={`transition-transform ${
                  isDailyImageOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isDailyImageOpen && (
              <div className="mr-4 border-r border-[var(--color-accent)] pr-3">
                <Link
                  to="/daily-image"
                  onClick={() => {
                    setIsDailyImageOpen(false);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm text-[var(--text-primary)] transition hover:bg-[var(--surface)]"
                >
                  <FiCalendar
                    size={16}
                    className="text-[var(--color-accent)]"
                  />
                  مشاهده تصویر امروز
                </Link>
              </div>
            )}

            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={mobileLinkClass}
            >
              درباره ما
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;