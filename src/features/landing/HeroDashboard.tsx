import {
  FiBell,
  FiCheckCircle,
  FiClock,
  FiCalendar,
} from "react-icons/fi";

import { motion } from "framer-motion";

const tasks = [
  { title: "تکمیل طراحی صفحه اصلی", time: "۰۹:۳۰", done: true },
  { title: "بررسی وظایف روزانه", time: "۱۱:۰۰", done: true },
  { title: "مطالعه و یادگیری React", time: "۱۳:۰۰", done: false },
];

const dashboardImages = [
  {
    image: `${import.meta.env.BASE_URL}images/dashboard.png`,
    title: "آمار و گزارش‌ها",
  },
  {
    image: `${import.meta.env.BASE_URL}images/tasks.png`,
    title: "داشبورد کاربان",
  },
  {
    image: `${import.meta.env.BASE_URL}images/statistics.png`,
    title: "مدیریت وظایف",
  },
];

function HeroDashboard() {
  return (
    <div className="flex w-full justify-center px-2 sm:px-4 lg:px-6">
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[var(--border-color)] bg-white/70 p-3 shadow-xl backdrop-blur-sm transition-colors duration-300 dark:border-white/10 dark:bg-transparent dark:shadow-none dark:backdrop-blur-0 sm:p-6 lg:p-8"
      >
        {/* Dashboard Header */}
        <div className="relative mb-5 flex items-center justify-between sm:mb-6">
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--color-accent)] shadow-[0_0_10px_var(--color-accent)]" />

              <span className="text-xs font-medium text-[var(--color-accent)]">
                فضای کاری شما
              </span>
            </div>

            <h2 className="text-lg font-black text-[var(--text-primary)] sm:text-2xl">
              نمای کلی کارها
            </h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              امروز چه برنامه‌ای داری؟
            </p>
          </div>

          <button
            type="button"
            aria-label="اعلان‌ها"
            className="relative rounded-xl border border-[var(--border-color)] bg-white/50 p-2.5 text-[var(--text-secondary)] transition hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)] dark:border-white/10 dark:bg-transparent sm:p-3"
          >
            <FiBell size={20} />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--color-accent)] ring-2 ring-[var(--app-bg)]" />
          </button>
        </div>

        {/* Dashboard Images */}
        <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {dashboardImages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.15 }}
              className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-white/50 p-2 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:bg-white/70 dark:border-white/10 dark:bg-transparent dark:hover:bg-transparent sm:p-2.5"
            >
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] w-full rounded-xl object-cover object-top"
              />

              <p className="mt-2 text-center text-xs font-bold text-[var(--text-primary)] sm:mt-2.5 sm:text-sm">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Dashboard Content */}
        <div className="relative mt-4 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-5">
          {/* Task List */}
          <div className="rounded-2xl border border-[var(--border-color)] bg-white/50 p-3 dark:border-white/10 dark:bg-transparent md:col-span-3 sm:p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                برنامه امروز
              </h3>

              <span className="rounded-lg border border-[var(--border-color)] bg-white/50 px-3 py-1 text-xs font-medium text-[var(--color-accent)] dark:border-white/10 dark:bg-transparent">
                ۳ وظیفه
              </span>
            </div>

            <div className="space-y-3">
              {tasks.map((task, index) => (
                <motion.div
                  key={task.title}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.12 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        task.done
                          ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                          : "bg-gray-100 text-[var(--text-secondary)] dark:bg-white/5"
                      }`}
                    >
                      {task.done ? (
                        <FiCheckCircle size={16} />
                      ) : (
                        <FiClock size={16} />
                      )}
                    </span>

                    <span
                      className={`truncate text-xs sm:text-sm ${
                        task.done
                          ? "text-[var(--text-secondary)] line-through"
                          : "font-medium text-[var(--text-primary)]"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>

                  <span className="shrink-0 text-[11px] text-[var(--text-secondary)]">
                    {task.time}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Progress Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-white/50 p-3 dark:border-white/10 dark:bg-transparent md:col-span-2 sm:p-4">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-xl border border-[var(--border-color)] bg-white/50 p-2 text-[var(--color-accent)] dark:border-white/10 dark:bg-transparent">
                  <FiCalendar size={20} />
                </span>

                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  پیشرفت روزانه
                </span>
              </div>

              <h3 className="text-3xl font-black text-[var(--text-primary)]">
                ۶۷٪
              </h3>

              <p className="mt-1 text-xs leading-6 text-[var(--text-secondary)]">
                عالی پیش می‌ری! به همین مسیر ادامه بده.
              </p>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex justify-between text-xs text-[var(--text-secondary)]">
                <span>میزان پیشرفت</span>
                <span>۸ از ۱۲</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "67%" }}
                  transition={{ duration: 1.4, delay: 0.5 }}
                  className="h-full rounded-full bg-gradient-to-l from-[var(--color-accent)] to-[#8AFFF0]"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default HeroDashboard;