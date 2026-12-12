import {
  FiCheckSquare,
  FiCalendar,
  FiBarChart2,
  FiArrowUpLeft,
  FiTarget,
  FiZap,
} from "react-icons/fi";

import { motion } from "framer-motion";

const features = [
  {
    icon: FiCheckSquare,
    number: "01",
    title: "مدیریت وظایف",
    description:
      "تمام کارهای روزانه‌ات رو در یک فضای منظم مدیریت کن و هیچ کاری رو فراموش نکن.",
  },
  {
    icon: FiCalendar,
    number: "02",
    title: "برنامه‌ریزی روزانه",
    description:
      "برای زمانت برنامه داشته باش، اولویت‌ها رو مشخص کن و با تمرکز بیشتری پیش برو.",
  },
  {
    icon: FiBarChart2,
    number: "03",
    title: "پیگیری پیشرفت",
    description:
      "میزان پیشرفت و کارهای انجام‌شده‌ات رو بررسی کن و مسیر رشدت رو ببین.",
  },
];

const extraFeatures = [
  {
    icon: FiTarget,
    title: "تمرکز روی اهداف",
    description: "قدم‌های کوچک و منظم برای رسیدن به هدف‌های بزرگ.",
  },
  {
    icon: FiZap,
    title: "سادگی و سرعت",
    description: "مدیریت کارها بدون پیچیدگی و اتلاف وقت.",
  },
];

function Features() {
  return (
    <section
      id="features"
      dir="rtl"
      className="relative mx-auto w-full max-w-5xl px-4 pt-10 pb-4 sm:px-6 sm:pt-12 sm:pb-5 lg:px-8"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-7 max-w-2xl text-center sm:mb-9"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[var(--surface)]/5 px-4 py-2 text-sm font-semibold text-[var(--color-accent)] backdrop-blur-[3px]">
          <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
          امکانات کاربان
        </span>

        <h2 className="mt-4 text-2xl font-black leading-relaxed text-[var(--text-primary)] sm:text-3xl md:text-4xl">
          همه‌چیز برای مدیریت بهتر زمان
        </h2>

        <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
          ابزارهای ساده و کاربردی برای اینکه هیچ کاری از برنامه‌ات جا نمونه.
        </p>
      </motion.div>

      {/* Main Feature Cards */}
      <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[var(--surface)]/5 p-4 backdrop-blur-[3px] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:bg-[var(--surface)]/10 sm:p-5"
            >
              {/* Card Number */}
              <span className="absolute left-5 top-4 text-3xl font-black text-[var(--text-primary)]/10 transition-colors group-hover:text-[var(--text-primary)]/20 sm:text-4xl">
                {feature.number}
              </span>

              {/* Icon */}
              <div className="relative mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--color-accent)]/15 bg-[var(--surface)]/10 text-[var(--color-accent)] transition-all duration-300 group-hover:border-[var(--color-accent)]/40 group-hover:bg-[var(--color-accent)]/10 sm:h-14 sm:w-14">
                <Icon size={24} strokeWidth={1.8} />
              </div>

              {/* Text */}
              <h3 className="relative text-base font-black text-[var(--text-primary)] transition-colors group-hover:text-[var(--color-accent)]">
                {feature.title}
              </h3>

              <p className="relative mt-2 flex-1 text-xs leading-7 text-[var(--text-secondary)] sm:text-sm">
                {feature.description}
              </p>

              {/* Bottom Decoration */}
              <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-xs font-medium text-[var(--text-secondary)] transition-colors group-hover:text-[var(--color-accent)]">
                  بیشتر بدانید
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[var(--surface)]/5 text-[var(--text-secondary)] transition-all duration-300 group-hover:border-[var(--color-accent)]/30 group-hover:text-[var(--color-accent)]">
                  <FiArrowUpLeft size={17} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Extra Features */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {extraFeatures.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group flex min-h-[85px] items-center gap-3 rounded-2xl border border-white/10 bg-[var(--surface)]/5 p-3 backdrop-blur-[3px] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:bg-[var(--surface)]/10 sm:p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[var(--surface)]/10 text-[var(--color-accent)] transition-all duration-300 group-hover:border-[var(--color-accent)]/30 group-hover:bg-[var(--color-accent)]/10 sm:h-11 sm:w-11">
                <Icon size={20} />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--color-accent)] sm:text-base">
                  {feature.title}
                </h3>

                <p className="mt-1 text-xs leading-6 text-[var(--text-secondary)]">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Features;