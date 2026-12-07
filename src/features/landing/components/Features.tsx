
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
      className="relative isolate mx-auto w-full max-w-7xl overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-72 w-72 rounded-full bg-[#49D6C8]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-10 -z-10 h-72 w-72 rounded-full bg-[#315D70]/30 blur-[100px]" />

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#49A6A0]/30 bg-[#173B4B]/70 px-4 py-2 text-sm font-semibold text-[#8AFFF0] shadow-lg shadow-black/10 backdrop-blur-xl">
          <span className="h-2 w-2 rounded-full bg-[#49D6C8] shadow-[0_0_10px_#49D6C8]" />
          امکانات کاربان
        </span>

        <h2 className="mt-5 text-2xl font-black leading-relaxed text-white sm:text-3xl md:text-4xl">
          همه‌چیز برای مدیریت بهتر زمان
        </h2>

        <p className="mt-4 text-sm leading-8 text-[#B8CCD5] sm:text-base">
          ابزارهای ساده و کاربردی برای اینکه هیچ کاری از برنامه‌ات جا نمونه.
        </p>
      </motion.div>

      {/* Main Feature Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#173B4B]/65 p-7 shadow-[0_15px_45px_-25px_rgba(0,0,0,0.6)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-2 hover:border-[#49D6C8]/50 hover:bg-[#1B4657]/80 hover:shadow-[0_25px_60px_-25px_rgba(73,214,200,0.2)]"
            >
              {/* Card Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#49D6C8]/0 blur-3xl transition-all duration-500 group-hover:bg-[#49D6C8]/15" />

              {/* Card Number */}
              <span className="absolute left-7 top-6 text-4xl font-black text-white/10 transition-colors duration-300 group-hover:text-[#49D6C8]/25">
                {feature.number}
              </span>

              {/* Icon */}
              <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#49D6C8]/20 bg-[#49A6A0]/15 text-[#70E8DC] transition-all duration-300 group-hover:scale-110 group-hover:border-[#49D6C8]/50 group-hover:bg-[#49A6A0] group-hover:text-[#102D3B] group-hover:shadow-[0_0_30px_rgba(73,214,200,0.25)]">
                <Icon size={28} strokeWidth={1.8} />
              </div>

              {/* Text */}
              <h3 className="relative text-lg font-black text-white transition-colors group-hover:text-[#70E8DC]">
                {feature.title}
              </h3>

              <p className="relative mt-3 text-sm leading-8 text-[#B8CCD5]">
                {feature.description}
              </p>

              {/* Bottom Decoration */}
              <div className="relative mt-6 flex items-center justify-between">
                <span className="text-xs font-medium text-[#91AEBB] transition-colors group-hover:text-[#70E8DC]">
                  بیشتر بدانید
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#B8CCD5] transition-all duration-300 group-hover:border-[#49D6C8]/40 group-hover:bg-[#49A6A0] group-hover:text-[#102D3B]">
                  <FiArrowUpLeft size={18} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Extra Features */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {extraFeatures.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#173B4B]/55 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#49D6C8]/40 hover:bg-[#1B4657]/80 hover:shadow-[0_15px_40px_-20px_rgba(73,214,200,0.2)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#49D6C8]/20 bg-[#49A6A0]/15 text-[#70E8DC] transition-all duration-300 group-hover:bg-[#49A6A0] group-hover:text-[#102D3B]">
                <Icon size={22} />
              </div>

              <div>
                <h3 className="font-bold text-white transition-colors group-hover:text-[#70E8DC]">
                  {feature.title}
                </h3>

                <p className="mt-1 text-xs leading-6 text-[#B8CCD5]">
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
