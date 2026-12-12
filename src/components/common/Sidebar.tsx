
import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiCheckSquare,
  FiSettings,
  FiTag,
  FiFolder,
  FiCalendar,
  FiBarChart2,
  FiTarget,
  FiBell,
} from "react-icons/fi";

const menuItems = [
  { title: "داشبورد", path: "/dashboard", icon: FiHome },
  { title: "وظایف من", path: "/tasks", icon: FiCheckSquare },
  { title: "تقویم", path: "/calendar", icon: FiCalendar },
  { title: "اهداف من", path: "/goals", icon: FiTarget },
  { title: "یادآورها", path: "/reminders", icon: FiBell },
  { title: "آمار و گزارش‌ها", path: "/reports", icon: FiBarChart2 },
  { title: "دسته‌بندی‌ها", path: "/categories", icon: FiFolder },
  { title: "برچسب‌ها", path: "/tags", icon: FiTag },
  { title: "تنظیمات", path: "/settings", icon: FiSettings },
];

type SidebarProps = {
  isOpen: boolean;
};

function Sidebar({ isOpen }: SidebarProps) {
  return (
    <aside
      className={`
        ${isOpen ? "block" : "hidden"}
        md:block w-full md:w-64 md:min-h-screen md:shrink-0
        border-b md:border-b-0 md:border-l
        border-[var(--border-color)]
        bg-[var(--surface-secondary)]
        text-[var(--text-primary)]
        transition-colors duration-300
      `}
    >
      <div className="px-4 py-6">
        <div className="mb-7 hidden px-3 md:block">
          <p className="text-xs font-semibold tracking-wider text-[var(--text-secondary)]">
            WORKSPACE
          </p>

          <h2 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
            فضای کاری من
          </h2>
        </div>

        <nav className="flex flex-row gap-2 overflow-x-auto md:flex-col">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                to={item.path}
                key={item.path}
                className={({ isActive }) =>
                  `
                    group flex min-h-11 shrink-0 items-center gap-3
                    rounded-xl px-3 py-3 text-sm font-semibold
                    transition-all duration-200 md:w-full
                    ${
                      isActive
                        ? "bg-[var(--color-accent)] text-[#102D3B] shadow-md shadow-black/10"
                        : "text-[var(--text-primary)] hover:bg-[var(--surface)] hover:text-[var(--color-accent)]"
                    }
                  `
                }
              >
                <Icon
                  size={19}
                  className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                />

                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
