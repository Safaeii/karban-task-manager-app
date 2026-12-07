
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
  {
    title: "داشبورد",
    path: "/dashboard",
    icon: FiHome,
  },
  {
    title: "وظایف من",
    path: "/tasks",
    icon: FiCheckSquare,
  },
  {
    title: "تقویم",
    path: "/calendar",
    icon: FiCalendar,
  },
  {
    title: "اهداف من",
    path: "/goals",
    icon: FiTarget,
  },
  {
    title: "یادآورها",
    path: "/reminders",
    icon: FiBell,
  },
  {
    title: "آمار و گزارش‌ها",
    path: "/reports",
    icon: FiBarChart2,
  },
  {
    title: "دسته‌بندی‌ها",
    path: "/categories",
    icon: FiFolder,
  },
  {
    title: "برچسب‌ها",
    path: "/tags",
    icon: FiTag,
  },
  {
    title: "تنظیمات",
    path: "/settings",
    icon: FiSettings,
  },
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
        border-[#315D70]
        bg-[#203B50]
        text-white
        transition-colors duration-300
      `}
    >
      <div className="px-4 py-6">
        <div className="mb-7 hidden px-3 md:block">
          <p className="text-xs font-medium tracking-wider text-[#9CB5C0]">
            WORKSPACE
          </p>
          <h2 className="mt-2 text-lg font-bold text-white">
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
                    rounded-xl px-3 py-3 text-sm font-medium
                    transition-all duration-200 md:w-full
                    ${
                      isActive
                        ? "bg-[#49A6A0] text-white shadow-lg shadow-black/10"
                        : "text-[#C2D2D9] hover:bg-[#315D70] hover:text-white"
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
