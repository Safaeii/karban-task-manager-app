
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Particles from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

import { FiUserPlus, FiArrowLeft, FiCheckCircle } from "react-icons/fi";

function RegisterPage() {
  const navigate = useNavigate();

  const particlesOptions = useMemo<ISourceOptions>(
    () => ({
      fullScreen: {
        enable: false,
      },
      fpsLimit: 60,
      detectRetina: true,

      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "grab",
          },
          resize: {
            enable: true,
          },
        },
        modes: {
          grab: {
            distance: 200,
            links: {
              opacity: 1,
            },
          },
        },
      },

      particles: {
        number: {
          value: 400,
          density: {
            enable: true,
          },
        },
        color: {
          value: ["#FFFFFF", "#8AFFF0", "#49D6C8", "#B8F7F1"],
        },
        shape: {
          type: "circle",
        },
        opacity: {
          value: {
            min: 0.7,
            max: 1,
          },
          animation: {
            enable: true,
            speed: 0.8,
            minimumValue: 0.45,
            sync: false,
          },
        },
        size: {
          value: {
            min: 1,
            max: 2.8,
          },
        },
        links: {
          enable: true,
          distance: 125,
          color: "#70E8DC",
          opacity: 0.65,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.8,
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "out",
          },
        },
      },
    }),
    []
  );

  return (
    <main
      dir="rtl"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[var(--app-bg)] px-4 py-10 text-[var(--text-primary)] transition-colors duration-300"
    >
      {/* Particles Background */}
      <div className="pointer-events-auto absolute inset-0 z-0">
        <Particles
          id="register-particles"
          options={particlesOptions}
          className="h-full w-full"
        />
      </div>

      {/* Register Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-lg"
      >
        {/* Main Card */}
        <div className="rounded-[28px] border border-[var(--border-color)] bg-white/10 p-6 shadow-none backdrop-blur-[2px] transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:backdrop-blur-0 sm:p-9">

          {/* Logo */}
          <div className="mb-8 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-accent)]/30 bg-white/10 text-[var(--color-accent)] dark:bg-white/[0.03]"
            >
              <FiUserPlus size={29} />
            </motion.div>

            <span className="mb-4 rounded-full border border-[var(--color-accent)]/30 bg-white/10 px-4 py-2 text-xs font-bold text-[var(--color-accent)] dark:bg-white/[0.03]">
              شروع ساده و سریع
            </span>

            <h1 className="text-2xl font-black text-[var(--text-primary)]">
              ورود مستقیم به کاربان
            </h1>

            <p className="mt-4 text-center text-sm leading-8 text-[var(--text-secondary)]">
              برای استفاده از کاربان نیازی به ساخت حساب کاربری نیست.
              <br />
              اطلاعات و وظایفت در همین مرورگر ذخیره می‌شوند.
            </p>
          </div>

          {/* Benefits */}
          <div className="mb-8 space-y-4 rounded-2xl border border-[var(--border-color)] bg-white/10 p-5 transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03]">
            {[
              "شروع سریع بدون ثبت‌نام",
              "مدیریت آسان وظایف روزانه",
              "تمرکز بیشتر روی اهداف",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm text-[var(--text-primary)]"
              >
                <FiCheckCircle
                  size={18}
                  className="shrink-0 text-[var(--color-accent)]"
                />
                {item}
              </div>
            ))}
          </div>

          {/* Button */}
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] py-4 font-bold text-[#102D3B] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 active:translate-y-0"
          >
            ورود به داشبورد
            <FiArrowLeft
              size={19}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>

          <div className="mt-7 border-t border-[var(--border-color)]/40 pt-6 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              همین حالا برنامه‌هات رو مدیریت کن
              <span className="mr-1 text-[var(--color-accent)]">♥</span>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[var(--text-secondary)]">
          کاربان؛ همراه تو در مسیر رسیدن به اهدافت
          <span className="mr-1 text-[var(--color-accent)]">♥</span>
        </p>
      </motion.div>
    </main>
  );
}

export default RegisterPage;
