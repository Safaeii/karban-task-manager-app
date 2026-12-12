
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Particles from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

import {
  FiArrowLeft,
  FiLogIn,
  FiCheckCircle,
  FiCheckSquare,
  FiTarget,
  FiCalendar,
} from "react-icons/fi";

const benefits = [
  {
    icon: FiCheckSquare,
    text: "مدیریت و سازمان‌دهی وظایف",
  },
  {
    icon: FiTarget,
    text: "پیگیری پیشرفت و اهداف",
  },
  {
    icon: FiCalendar,
    text: "برنامه‌ریزی بهتر برای روزهای شلوغ",
  },
];

function LoginPage() {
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
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[var(--app-bg)] px-4 py-12 text-[var(--text-primary)] transition-colors duration-300"
    >
      {/* Particles Background */}
      <div className="pointer-events-auto absolute inset-0 z-0">
        <Particles
          id="login-particles"
          options={particlesOptions}
          className="h-full w-full"
        />
      </div>

      {/* Login Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-[440px]"
      >
        {/* Main Card */}
        <div className="rounded-[30px] border border-[var(--border-color)] bg-white/10 p-7 shadow-none backdrop-blur-[2px] transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:backdrop-blur-0 sm:p-10">

          {/* Logo */}
          <div className="mb-9 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6 flex h-[76px] w-[76px] items-center justify-center rounded-[24px] border border-[var(--color-accent)]/30 bg-white/10 text-[var(--color-accent)] transition-colors duration-300 dark:bg-white/[0.03]"
            >
              <FiLogIn size={32} />
            </motion.div>

            <span className="mb-4 rounded-full border border-[var(--color-accent)]/30 bg-white/10 px-4 py-2 text-xs font-bold text-[var(--color-accent)] dark:bg-white/[0.03]">
              به فضای کاری خودت خوش اومدی
            </span>

            <h1 className="text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
              ورود به کاربان
            </h1>

            <p className="mt-4 text-center text-sm leading-8 text-[var(--text-secondary)]">
              برای مدیریت وظایف و پیگیری اهدافت،
              <br className="hidden sm:block" />
              وارد فضای کاری خودت شو.
            </p>
          </div>

          {/* Benefits */}
          <div className="mb-8 space-y-4 rounded-2xl border border-[var(--border-color)] bg-white/10 p-5 transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03]">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.text}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + index * 0.1,
                  }}
                  className="flex items-center gap-3 text-sm text-[var(--text-primary)]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-accent)]/20 bg-white/10 text-[var(--color-accent)] dark:bg-white/[0.03]">
                    <Icon size={18} />
                  </div>

                  {benefit.text}

                  <FiCheckCircle
                    className="mr-auto shrink-0 text-[var(--color-accent)]"
                    size={17}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Login Button */}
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

          <p className="mt-6 text-center text-xs text-[var(--text-secondary)]">
            بدون نیاز به وارد کردن ایمیل یا رمز عبور
          </p>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-sm font-medium text-[var(--text-secondary)]">
          کاربان؛ همراه تو در مسیر رسیدن به اهدافت
          <span className="mr-1 text-[var(--color-accent)]">♥</span>
        </p>
      </motion.div>
    </main>
  );
}

export default LoginPage;
