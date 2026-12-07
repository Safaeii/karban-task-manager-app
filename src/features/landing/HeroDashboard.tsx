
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
    title: "داشبورد کاربان",
  },
  {
    image: `${import.meta.env.BASE_URL}images/tasks.png`,
    title: "مدیریت وظایف",
  },
  {
    image: `${import.meta.env.BASE_URL}images/statistics.png`,
    title: "آمار و گزارش‌ها",
  },
];

function HeroDashboard() {
  return (
    <div className="flex w-full justify-center px-2 sm:px-4">
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative w-full max-w-[950px] overflow-hidden rounded-3xl border border-[#49A6A0]/30 bg-[#173B4B]/65 p-4 shadow-[0_25px_80px_-25px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-7"
      >
        {/* Decorative Glow */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#49A6A0]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-[#315D70]/30 blur-3xl" />

        {/* Dashboard Header */}
        <div className="relative mb-7 flex items-center justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#49A6A0] shadow-[0_0_10px_#49A6A0]" />

              <span className="text-xs font-medium text-[#8ADBD3]">
                فضای کاری شما
              </span>
            </div>

            <h2 className="text-lg font-black text-white sm:text-2xl">
              نمای کلی کارها
            </h2>

            <p className="mt-1 text-xs text-[#B5CAD2] sm:text-sm">
              امروز چه برنامه‌ای داری؟
            </p>
          </div>

          <button
            type="button"
            aria-label="اعلان‌ها"
            className="relative rounded-xl border border-white/10 bg-white/5 p-3 text-[#8ADBD3] shadow-sm backdrop-blur-md transition hover:-translate-y-1 hover:border-[#49A6A0]/50 hover:bg-[#49A6A0]/10 hover:shadow-md"
          >
            <FiBell size={20} />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#49A6A0] ring-2 ring-[#173B4B]" />
          </button>
        </div>

        {/* Dashboard Images */}
        <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {dashboardImages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.2 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#102D3B]/60 p-2 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#49A6A0]/50 hover:shadow-[0_10px_30px_rgba(73,166,160,0.12)] sm:p-3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] w-full rounded-xl object-cover object-top"
              />

              <p className="mt-3 text-center text-xs font-bold text-[#DCEBED] sm:text-sm">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Dashboard Content */}
        <div className="relative mt-5 grid grid-cols-1 gap-4 md:grid-cols-5">

          {/* Task List */}
          <div className="rounded-2xl border border-white/10 bg-[#102D3B]/55 p-4 backdrop-blur-md md:col-span-3 sm:p-5">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-bold text-white">
                برنامه امروز
              </h3>

              <span className="rounded-lg border border-[#49A6A0]/20 bg-[#49A6A0]/10 px-3 py-1 text-xs font-medium text-[#8ADBD3]">
                ۳ وظیفه
              </span>
            </div>

            <div className="space-y-4">
              {tasks.map((task, index) => (
                <motion.div
                  key={task.title}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.15 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        task.done
                          ? "bg-[#49A6A0]/15 text-[#70D6C9]"
                          : "bg-white/10 text-[#A7C5D0]"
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
                          ? "text-[#829CA8] line-through"
                          : "font-medium text-[#E5F0F2]"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>

                  <span className="shrink-0 text-[11px] text-[#9CB2BD]">
                    {task.time}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Progress Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#49A6A0]/25 bg-gradient-to-br from-[#245363]/90 via-[#173B4B]/90 to-[#102D3B]/90 p-4 shadow-lg md:col-span-2 sm:p-5">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-xl border border-white/10 bg-white/10 p-2 text-[#8ADBD3]">
                  <FiCalendar size={20} />
                </span>

                <span className="text-xs font-medium text-[#B5CAD2]">
                  پیشرفت روزانه
                </span>
              </div>

              <h3 className="text-3xl font-black text-white">
                ۶۷٪
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#B5CAD2]">
                عالی پیش می‌ری! به همین مسیر ادامه بده.
              </p>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex justify-between text-xs text-[#B5CAD2]">
                <span>میزان پیشرفت</span>
                <span>۸ از ۱۲</span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "67%" }}
                  transition={{ duration: 1.4, delay: 0.5 }}
                  className="h-full rounded-full bg-gradient-to-l from-[#8ADBD3] to-[#49A6A0] shadow-[0_0_12px_rgba(73,166,160,0.5)]"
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
